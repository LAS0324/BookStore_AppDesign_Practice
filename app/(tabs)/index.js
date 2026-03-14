import 'react-native-gesture-handler';
import React from 'react'; 
import { View, Text, ScrollView, StyleSheet } from 'react-native'; 
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // 用於底部工具列圖示
import BookCard from '../../components/BookCard';
// 引入你的頁面組件（後面會寫 HomeScreen 範例）
import HomeScreen from '../HomeScreen';
import CustomDrawerContent from '../../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// 底部工具列 (Bottom Tab Bar)
function MyTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === 'Home' ? 'home' : 'book';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200EE',
      })}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: '首頁' }} />
      <Tab.Screen name="Wishlist" component={HomeScreen} options={{ title: '收藏' }} />
      <Tab.Screen name="Cart" component={HomeScreen} options={{ title: '購物車' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    
      <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
        <Drawer.Screen name="Main" component={MyTabs} options={{ title: 'Book Store' }} />
        <Drawer.Screen name="Account" component={HomeScreen} />
        <Drawer.Screen name="Setting" component={HomeScreen} />
      </Drawer.Navigator>
    
  );
}



// 在你的 ScrollView 裡面
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  <BookCard 
    title="Fashionopolis" 
    price="46.99"
    rating="4.0"
    imageUri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRopVHnRT5kSRJc-VQkSFA2yKWMCeTPfzbkCCnfdp3KoxZSEgbZZwfXvzYx4J09EXuv8wgeoW72v4RdlycpLudjpJgeBAF52Bzz7Ym4fE9B&s=10"
  />
  <BookCard 
    title="Chanel" 
    price="35.00"
    rating="4.5"
    imageUri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRopVHnRT5kSRJc-VQkSFA2yKWMCeTPfzbkCCnfdp3KoxZSEgbZZwfXvzYx4J09EXuv8wgeoW72v4RdlycpLudjpJgeBAF52Bzz7Ym4fE9B&s=10" 
  />
</ScrollView>