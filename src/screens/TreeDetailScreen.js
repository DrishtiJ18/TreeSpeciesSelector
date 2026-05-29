import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image
} from 'react-native';

export default function TreeDetailScreen({
    route,
}) {
    const { tree } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.name}>
                {tree.name}
            </Text>

            <View style={styles.categoryContainer}>
                <Text style={styles.category}>
                    {tree.category}
                </Text>
            </View>
            <Image
                source={{ uri: tree.image }}
                style={styles.image}
            />
            <Text style={styles.description}>
                {tree.description}
            </Text>

            <Text style={styles.details}>
                {tree.details}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    name: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 10,
    },
    categoryContainer: {
        alignSelf: 'flex-start',
        backgroundColor: '#dff5e1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 20,
    },
    category: {
        color: '#2d6a4f',
        fontWeight: '600',
    },
    description: {
        fontSize: 16,
        color: '#555',
        marginBottom: 20,
    },
    details: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
    },
    image: {
        width: '100%',
        height: 220,
        borderRadius: 12,
        marginBottom: 20,
    },
});