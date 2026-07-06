from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

# 1. Custom User Model
class User(AbstractUser):
    is_tutor = models.BooleanField(default=False)
    is_student = models.BooleanField(default=False)

    def __str__(self):
        return self.username

# 2. Subject Model
class Subject(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

# 3. Profile Model (for Tutors and Students)
class Profile(models.Model):
    EDUCATION_LEVEL_CHOICES = [
        ('BEPC', 'BEPC'),
        ('BAC', 'BAC'),
        ('LICENCE_1', 'Licence 1'),
        ('LICENCE_2', 'Licence 2'),
        ('LICENCE_3', 'Licence 3'),
        ('MASTER_1', 'Master 1'),
        ('MASTER_2', 'Master 2'),
        ('DOCTORAT', 'Doctorat'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    bio = models.TextField(blank=True)
    hourly_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    subjects = models.ManyToManyField(Subject, related_name='tutors_or_students')
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.00)
    profile_picture = models.URLField(max_length=500, blank=True)
    country = models.CharField(max_length=100, blank=True)
    phone_number = models.CharField(max_length=25, blank=True)
    education_level = models.CharField(max_length=20, choices=EDUCATION_LEVEL_CHOICES, blank=True)

    def __str__(self):
        return f"Profile of {self.user.username}"

# 4. Session Model
class Session(models.Model):
    STATUS_CHOICES = [
        ('PENDING', 'En Attente'),
        ('CONFIRMED', 'Confirmée'),
        ('COMPLETED', 'Terminée'),
        ('CANCELED', 'Annulée'),
    ]

    tutor = models.ForeignKey(User, related_name='tutoring_sessions', on_delete=models.CASCADE, limit_choices_to={'is_tutor': True})
    student = models.ForeignKey(User, related_name='student_sessions', on_delete=models.CASCADE, limit_choices_to={'is_student': True})
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    meeting_url = models.URLField(max_length=500, blank=True)

    def __str__(self):
        return f"Session {self.id}: {self.subject} - {self.start_time}"

# 5. Resource Model
class Resource(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    file_url = models.URLField(max_length=500)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    uploaded_by = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.title

# 6. Progress Model
class Progress(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'is_student': True})
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    metric = models.CharField(max_length=100) # Ex: 'Note', 'Compétence'
    value = models.DecimalField(max_digits=5, decimal_places=2)
    date_recorded = models.DateField(auto_now_add=True)
    notes = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = "Progress"

    def __str__(self):
        return f"{self.student.username} - {self.metric} ({self.value})"

# 7. Review Model
class Review(models.Model):
    tutor = models.ForeignKey(User, related_name='reviews_received', on_delete=models.CASCADE, limit_choices_to={'is_tutor': True})
    student = models.ForeignKey(User, related_name='reviews_given', on_delete=models.CASCADE, limit_choices_to={'is_student': True})
    session = models.OneToOneField(Session, on_delete=models.CASCADE)
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review for {self.tutor.username} by {self.student.username}"
