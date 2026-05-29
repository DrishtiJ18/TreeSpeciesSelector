import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
  ActivityIndicator,
} from 'react-native';

export default function TreeCard({ item, onPress }) {
  const [loading, setLoading] = useState(true);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}>

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
          onLoadEnd={() =>
            setLoading(false)
          }
        />

        {loading && (
          <View style={styles.loader}>
            <ActivityIndicator
              size="small"
              color="#2d6a4f"
            />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>
          {item.name}
        </Text>

        <View
          style={styles.categoryContainer}>
          <Text style={styles.category}>
            {item.category}
          </Text>
        </View>

        <Text style={styles.description}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },

  imageContainer: {
    height: 200,
    backgroundColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  loader: {
    position: 'absolute',
  },

  content: {
    padding: 14,
  },

  name: {
    fontSize: 20,
    fontWeight: '700',
  },

  categoryContainer: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#dff5e1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  category: {
    color: '#2d6a4f',
    fontWeight: '600',
  },

  description: {
    marginTop: 10,
    color: '#555',
    lineHeight: 20,
  },
});