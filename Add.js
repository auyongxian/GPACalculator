import React, {useState} from 'react';
import {Text, TextInput, TouchableOpacity, View, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GradePicker from './GradePicker.js';
import {defaultcredits} from './Data.js';
import styles from './Styles.js';

const Add = ({navigation, route}) => {
  let mydata = JSON.parse(route.params.datastring);

  let firsttitle = '';
  if (mydata.length > 0) {
    firsttitle = mydata[0].title;
  }

  const [code, setCode] = useState('');
  const [grade, setGrade] = useState('A');
  const [credits, setCredits] = useState(String(defaultcredits));
  const [type, setType] = useState(firsttitle);


  let semesteritems = [];
  for (let s = 0; s < mydata.length; s++) {
    semesteritems.push(<Picker.Item key={s} label={mydata[s].title} value={mydata[s].title}/>);
  }


  const setData = async (value) => {
    await AsyncStorage.setItem('gpadata', value);
    navigation.navigate('Home');
  };

  const submit = () => {
    if (mydata.length == 0) {
      Alert.alert('Please add a semester first');
      return;
    }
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


    let indexnum = 0;
    for (let s = 0; s < mydata.length; s++) {
      if (mydata[s].title == type) {
        indexnum = s;
      }
    }


    let classes = mydata[indexnum].data;
    for (let i = 0; i < classes.length; i++) {
      if (classes[i].key == newcode) {
        Alert.alert(newcode + ' is already in ' + type);
        return;
      }
    }

    classes.push({key: newcode, grade: grade, credits: newcredits});   // [Week 6, Ex 1D]
    setData(JSON.stringify(mydata));
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Add class</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Module code</Text>
        <TextInput style={styles.input} placeholder='e.g. C346' onChangeText={(text) => setCode(text)}/>
        <Text style={styles.label}>Grade</Text>
        <GradePicker grade={grade} setGrade={setGrade}/>
        <Text style={styles.label}>Credits</Text>
        <TextInput style={styles.input} value={credits} keyboardType='numeric'
          onChangeText={(text) => setCredits(text)}/>
        <Text style={styles.label}>Semester</Text>
        <View style={styles.input}>
          <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
            {semesteritems}
          </Picker>
        </View>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineButton} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.outlineText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={submit}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Add;
