import { View, Text, StyleSheet, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function BookDetail() {
    const { title, price } = useLocalSearchParams(); // 接收傳過來的參數
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.price}>售價：${price}</Text>
            <Text style={styles.description}>這裡可以放這本書的介紹文字...</Text>
            <Button title="返回" onPress={() => router.back()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold' },
    price: { fontSize: 20, color: '#6200EE', marginVertical: 10 }
});