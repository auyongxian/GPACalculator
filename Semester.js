// Semester.js - add, rename or delete a semester [same pattern as Edit.js: Week 6 Ex 2, Week 7 saving]
import React, {useState} from 'react';
import {Text, TextInput, TouchableOpacity, View, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './Styles.js';

const Semester = ({navigation, route}) => {
  // index -1 = new semester, otherwise the position of the semester being renamed
  let index = route.params.index;
  const [title, setTitle] = useState(route.params.title);

  let mydata = JSON.parse(route.params.datastring);

  const setData = async (value) => {
    await AsyncStorage.setItem('gpadata', value);
    navigation.navigate('Home');
  };

  const save = () => {
    let newtitle = title.trim();
    if (newtitle == '') {
      Alert.alert('Please enter a semester name');
      return;
    }
    // names must be different, because Add and Edit find a semester by its name
    for (let s = 0; s < mydata.length; s++) {
      if (s != index && mydata[s].title == newtitle) {
        Alert.alert(newtitle + ' already exists');
        return;
      }
    }
    if (index == -1) {
      mydata.push({data: [], title: newtitle});   // new, empty semester at the end
    } else {
      mydata[index].title = newtitle;             // rename, classes stay the same
    }
    setData(JSON.stringify(mydata));
  };

  const remove = () => {   // [Week 6, Ex 2E + 2F confirmation alert]
    Alert.alert('Are you sure?', 'Delete ' + route.params.title + ' and all its classes?', [
      {text: 'Yes', onPress: () => {
        mydata.splice(index, 1);
        setData(JSON.stringify(mydata));
      }},
      {text: 'No'},
    ]);
  };

  // the Delete button only makes sense for a semester that already exists
  let deletebutton = null;
  if (index != -1) {
    deletebutton = (
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.deleteButton} onPress={remove}>
          <Text style={styles.buttonText}>Delete semester</Text>
        </TouchableOpacity>
      </View>
    );
  }

  let heading = 'Rename semester';
  if (index == -1) {
    heading = 'Add semester';
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{heading}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Semester name</Text>
        <TextInput style={styles.input} value={title} placeholder='e.g. Semester 3'
          onChangeText={(text) => setTitle(text)}/>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineButton} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.outlineText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </View>
      {deletebutton}
    </View>
  );
};

export default Semester;
