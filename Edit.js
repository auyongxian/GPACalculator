
import React, {useState} from 'react';
import {Text, TextInput, TouchableOpacity, View, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GradePicker from './GradePicker.js';
import styles from './Styles.js';

const Edit = ({navigation, route}) => {

  const [code, setCode] = useState(route.params.key);
  const [grade, setGrade] = useState(route.params.grade);
  const [credits, setCredits] = useState(String(route.params.credits));

  let mydata = JSON.parse(route.params.datastring);


  let indexnum = 0;
  for (let s = 0; s < mydata.length; s++) {
    if (mydata[s].title == route.params.type) {
      indexnum = s;
    }
  }

  const setData = async (value) => {
    await AsyncStorage.setItem('gpadata', value);
    navigation.navigate('Home');
  };

  const save = () => {   // [Week 6, Ex 2D]
    let newcode = code.trim().toUpperCase();
    if (newcode == '') {
      Alert.alert('Please enter a module code');
      return;
    }
    let newcredits = parseInt(credits);
    if (isNaN(newcredits) || newcredits <= 0) {
      Alert.alert('Credits must be a whole number above 0');
      return;
    }

    let classes = mydata[indexnum].data;
    for (let i = 0; i < classes.length; i++) {
      if (i != route.params.index && classes[i].key == newcode) {
        Alert.alert(newcode + ' is already in ' + route.params.type);
        return;
      }
    }
    classes[route.params.index] = {key: newcode, grade: grade, credits: newcredits};
    setData(JSON.stringify(mydata));
  };

  const remove = () => {   // [Week 6, Ex 2E + 2F confirmation alert]
    Alert.alert('Are you sure?', 'Delete ' + route.params.key + '?', [
      {text: 'Yes', onPress: () => {
        mydata[indexnum].data.splice(route.params.index, 1);
        setData(JSON.stringify(mydata));
      }},
      {text: 'No'},
    ]);
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Edit class</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{route.params.type}</Text>
        <Text style={styles.label}>Module code</Text>
        <TextInput style={styles.input} value={code} onChangeText={(text) => setCode(text)}/>
        <Text style={styles.label}>Grade</Text>
        <GradePicker grade={grade} setGrade={setGrade}/>
        <Text style={styles.label}>Credits</Text>
        <TextInput style={styles.input} value={credits} keyboardType='numeric'
          onChangeText={(text) => setCredits(text)}/>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineButton} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.outlineText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </View>
      {/* red Delete button, asks first with a confirm Alert */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.deleteButton} onPress={remove}>
          <Text style={styles.buttonText}>Delete class</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Edit;
