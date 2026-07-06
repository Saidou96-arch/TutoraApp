from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Profile, Subject, User


class AuthFlowTests(APITestCase):
    def test_register_then_login(self):
        response = self.client.post('/api/auth/register/', {
            'username': 'alice', 'email': 'alice@example.com',
            'password': 'strongpass123', 'is_student': True,
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('token', response.data)

        response = self.client.post('/api/auth/login/', {
            'username': 'alice', 'password': 'strongpass123',
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('token', response.data)


class TutorDirectoryTests(APITestCase):
    def setUp(self):
        self.subject = Subject.objects.create(name='Math')
        self.tutor = User.objects.create_user(username='tutor1', password='pass12345', is_tutor=True)
        self.profile = Profile.objects.create(user=self.tutor, bio='Great at math')
        self.profile.subjects.add(self.subject)
        self.student = User.objects.create_user(username='student1', password='pass12345', is_student=True)
        self.client.force_authenticate(user=self.student)

    def test_search_finds_tutor_by_subject(self):
        response = self.client.get('/api/tutors/?search=Math')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        usernames = [t['user']['username'] for t in response.data]
        self.assertIn('tutor1', usernames)

    def test_tutor_reviews_endpoint(self):
        response = self.client.get(f'/api/tutors/{self.profile.id}/reviews/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, [])


class SessionLifecycleTests(APITestCase):
    def setUp(self):
        self.subject = Subject.objects.create(name='Physics')
        self.tutor = User.objects.create_user(username='tutor2', password='pass12345', is_tutor=True)
        self.student = User.objects.create_user(username='student2', password='pass12345', is_student=True)
        self.start = timezone.now() + timezone.timedelta(days=1)
        self.end = self.start + timezone.timedelta(hours=1)

    def test_confirm_and_cancel_flow(self):
        self.client.force_authenticate(user=self.student)
        response = self.client.post('/api/sessions/', {
            'tutor': self.tutor.id, 'subject': self.subject.id,
            'start_time': self.start.isoformat(), 'end_time': self.end.isoformat(),
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        session_id = response.data['id']
        self.assertEqual(response.data['status'], 'PENDING')

        # A stranger cannot confirm.
        outsider = User.objects.create_user(username='outsider', password='pass12345', is_tutor=True)
        self.client.force_authenticate(user=outsider)
        response = self.client.post(f'/api/sessions/{session_id}/confirm/')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

        self.client.force_authenticate(user=self.tutor)
        response = self.client.post(f'/api/sessions/{session_id}/confirm/', {
            'meeting_url': 'https://meet.example.com/abc',
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'CONFIRMED')

        self.client.force_authenticate(user=self.student)
        response = self.client.post(f'/api/sessions/{session_id}/cancel/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'CANCELED')


class ResourcePermissionTests(APITestCase):
    def setUp(self):
        self.subject = Subject.objects.create(name='History')
        self.tutor = User.objects.create_user(username='tutor3', password='pass12345', is_tutor=True)
        self.student = User.objects.create_user(username='student3', password='pass12345', is_student=True)
        self.payload = {
            'title': 'Intro to History', 'description': 'A primer',
            'file_url': 'https://example.com/doc.pdf', 'subject': self.subject.id,
        }

    def test_student_cannot_upload_resource(self):
        self.client.force_authenticate(user=self.student)
        response = self.client.post('/api/resources/', self.payload)
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_tutor_can_upload_resource(self):
        self.client.force_authenticate(user=self.tutor)
        response = self.client.post('/api/resources/', self.payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
