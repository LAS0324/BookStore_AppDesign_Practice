import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CustomDrawerContent(props) {
    return (
        <DrawerContentScrollView {...props}>
            <View style={styles.header}>
                <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.avatar} />
                <Text style={styles.username}>May</Text>
            </View>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

const styles = StyleSheet.create({
    header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#ccc', alignItems: 'center' },
    avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
    username: { fontSize: 18, fontWeight: 'bold' }
});