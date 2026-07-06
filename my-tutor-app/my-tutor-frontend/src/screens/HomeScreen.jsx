import { useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image, SafeAreaView } from 'react-native';
import { Feather, FontAwesome} from '@expo/vector-icons';
import { menuItems, sessions, popularCourses,} from '../utils/MetaData'
import { AuthContext } from '../context/AuthContext';

import profileImage from '../../assets/profile.avif';

// --- COMPOSANTS UTILITAIRES ---

const SidebarMenuItem = ({ name, icon, screenName, navigation }) => (
  <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate(screenName)}>
    <View style={styles.menuIconContainer}>
      <Feather name={icon} size={22} color="#2196F3" />
    </View>
    <Text style={styles.menuText}>{name}</Text>
  </TouchableOpacity>
);

const SessionCard = ({ session }) => (
  <View style={styles.sessionCard}>
    <Image source={session.img} style={styles.sessionImage} />
    <View style={styles.sessionDetails}>
      <Text style={styles.sessionName}>{session.name}</Text>
      <View style={styles.sessionRow}>
        <Feather name="book-open" size={14} color="#555" style={{marginRight: 5}}/>
        <Text style={styles.sessionText}>{session.subject}</Text>
      </View>
      <View style={styles.sessionRow}>
        <Feather name="calendar" size={14} color="#555" style={{marginRight: 5}}/>
        <Text style={styles.sessionText}>{session.date}</Text>
      </View>
      <View style={styles.sessionRow}>
        <Feather name="clock" size={14} color="#555" style={{marginRight: 5}}/>
        <Text style={styles.sessionText}>{session.time}</Text>
      </View>
    </View>
  </View>
);

const CourseCard = ({ course }) => (
  <TouchableOpacity style={styles.courseCard}>
    <Text style={styles.courseTitle}>{course.title}</Text>
    <Text style={styles.courseDetail}>{course.duration}</Text>
    <Text style={styles.courseDetail}>Meilleurs mentors de l'industrie</Text>
    <Text style={styles.courseDetail}>Cours en direct</Text>

    <View style={styles.courseFooter}>
      <Text style={styles.courseRating}>Notation {Array(Math.round(course.rating)).fill(0).map((_, i) => (
        <FontAwesome key={i} name="star" size={12} color="#FFC300" />
      ))}</Text>
      <Feather name="bookmark" size={20} color="#2196F3" />
    </View>
  </TouchableOpacity>
);

// --- COMPOSANT PRINCIPAL ---

export default function HomeScreen({navigation}) {
  const { user } = useContext(AuthContext);
  const displayName = user?.first_name || user?.username || 'there';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainRow}>

        {/* --- MENU (colonne gauche) --- */}
        <View style={styles.leftMenu}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.leftMenuContent}>
            {menuItems.map((item, index) => (
              <SidebarMenuItem
                key={index}
                name={item.name}
                icon={item.icon}
                screenName={item.screen}
                navigation={navigation}
              />
            ))}
          </ScrollView>
        </View>

        {/* --- CONTENU (colonne droite) --- */}
        <ScrollView style={styles.rightContent} contentContainerStyle={styles.scrollContainer}>

          {/* HEADER & SEARCH */}
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <Image source={profileImage} style={styles.profileImage} />
              <Text style={styles.greetingText}>Bonjour, {displayName}</Text>
            </View>
            <Feather name="bell" size={24} color="#333" />
          </View>

          <TouchableOpacity testID="home-search-bar" style={styles.searchContainer} onPress={() => navigation.navigate('search')} activeOpacity={0.7}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search here"
              placeholderTextColor="#777"
              editable={false}
              pointerEvents="none"
            />
            <Feather name="search" size={20} color="#333" style={styles.searchIcon} />
          </TouchableOpacity>

          {/* UPCOMING SESSIONS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Séances à venir</Text>
            <TouchableOpacity><Text style={styles.viewAllText}>View all</Text></TouchableOpacity>
          </View>
          <View>
            {sessions.map((session, index) => (
              <SessionCard key={index} session={session} />
            ))}
          </View>

          {/* POPULAR COURSES */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cours populaires</Text>
            <TouchableOpacity><Text style={styles.viewAllText}>View all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {popularCourses.map((course, index) => (
              <CourseCard key={index} course={course} />
            ))}
          </ScrollView>

          {/* TRENDING VIDEOS (Simulé) */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Vidéos tendances</Text>
            <TouchableOpacity><Text style={styles.viewAllText}>View all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {/* Simulez les cartes vidéo */}
            <View style={styles.videoCard}><Text style={styles.videoText}>Maths solution</Text></View>
            <View style={styles.videoCard}><Text style={styles.videoText}>UX Design</Text></View>
            <View style={styles.videoCard}><Text style={styles.videoText}>Placement prep...</Text></View>
          </ScrollView>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// --- STYLES ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainRow: {
    flex: 1,
    flexDirection: 'row',
  },

  // --- Menu (colonne gauche) ---
  leftMenu: {
    width: 92,
    backgroundColor: '#F7FAFF',
    borderRightWidth: 1,
    borderRightColor: '#E6F0FF',
  },
  leftMenuContent: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  sidebarItem: {
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },

  // --- Contenu (colonne droite) ---
  rightContent: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },

  // --- Header ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  greetingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },

  // --- Search ---
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    height: 50,
    marginBottom: 30,
    paddingHorizontal: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  searchIcon: {
    marginLeft: 10,
  },

  // --- Sections General ---
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewAllText: {
    fontSize: 14,
    color: '#2196F3',
  },

  // --- Menu icon (partagé sidebar) ---
  menuIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E6F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#2196F3'
  },
  menuText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#555',
    paddingHorizontal: 4,
  },

  // --- Session Cards ---
  sessionCard: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  sessionImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  sessionDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  sessionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionText: {
    fontSize: 14,
    color: '#555',
  },

  // --- Course Cards ---
  horizontalScroll: {
    marginBottom: 20,
  },
  courseCard: {
    width: 220, // Taille fixe pour la carte
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  courseDetail: {
    fontSize: 13,
    color: '#555',
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  courseRating: {
    fontSize: 14,
    color: '#333',
  },

  // --- Video Cards ---
  videoCard: {
    width: 150,
    height: 100,
    backgroundColor: '#E0E0E0', // Couleur de fond pour simuler la miniature
    borderRadius: 10,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    color: '#333',
    fontSize: 14,
  }
});
