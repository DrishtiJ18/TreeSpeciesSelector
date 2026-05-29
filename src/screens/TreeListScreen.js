import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';

import debounce from 'lodash/debounce';

import { trees, categories } from '../data';
import TreeCard from '../components/TreeCard';

export default function TreeListScreen({ navigation }) {
  const flatListRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState('All');

  const [searchText, setSearchText] = useState('');

  const [debouncedSearch, setDebouncedSearch] = useState('');


  const debouncedSearchHandler =
    useRef(
      debounce(text => {
        setDebouncedSearch(text);
      }, 400),
    ).current;

  useEffect(() => {
    debouncedSearchHandler(searchText);

    return () => {
      debouncedSearchHandler.cancel();
    };
  }, [searchText]);


  const filteredTrees = useMemo(() => {
    return trees.filter(tree => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : tree.category ===
          selectedCategory;

      const matchesSearch =
        tree.name
          .toLowerCase()
          .includes(
            debouncedSearch.toLowerCase(),
          );

      return (
        matchesCategory &&
        matchesSearch
      );
    });
  }, [
    selectedCategory,
    debouncedSearch,
  ]);

  const handleCategoryPress =
    category => {
      setSelectedCategory(category);

      flatListRef.current?.scrollToOffset(
        {
          offset: 0,
          animated: true,
        },
      );
    };

  const renderItem = ({ item }) => (
    <TreeCard
      item={item}
      onPress={() =>
        navigation.navigate(
          'Tree Details',
          {
            tree: item,
          },
        )
      }
    />
  );

  return (
    <View style={styles.container}>

      {/* Search Bar */}

      <TextInput
        placeholder="Search trees..."
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchInput}
        placeholderTextColor="#888"
      />

      {/* Categories */}

      <View style={styles.filterContainer}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory ===
              category &&
              styles.activeButton,
            ]}
            onPress={() =>
              handleCategoryPress(
                category,
              )
            }>
            <Text
              style={[
                styles.filterText,
                selectedCategory ===
                category &&
                styles.activeText,
              ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tree List */}

      <FlatList
        ref={flatListRef}
        data={filteredTrees}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 20,
        }}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={3}
        removeClippedSubviews
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No search results found
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 16,
  },

  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    elevation: 2,
    color: '#000',
  },

  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },

  filterButton: {
    backgroundColor: '#ddd',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  activeButton: {
    backgroundColor: '#2d6a4f',
  },

  filterText: {
    color: '#333',
    fontWeight: '500',
  },

  activeText: {
    color: '#fff',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
  },

  emptyText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
});