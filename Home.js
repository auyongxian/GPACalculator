
import React, {useState} from 'react';
import {StatusBar, SectionList, Text, TouchableOpacity, View, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {datasource, gradepoints, gradecolors, getCredits} from './Data.js';
import styles from './Styles.js';

const Home = ({navigation}) => {
  const [mydata, setMydata] = useState([]);


  const getData = async () => {
    let datastr = await AsyncStorage.getItem('gpadata');
    if (datastr == null) {
      setMydata(datasource);
    } else if (datastr != JSON.stringify(mydata)) {
      setMydata(JSON.parse(datastr));
    }
  };
  getData();


  const reset = () => {
    Alert.alert('Reset to sample data?', 'All your classes and semesters will be replaced.', [
      {text: 'Yes', onPress: async () => {
        await AsyncStorage.setItem('gpadata', JSON.stringify(datasource));
        setMydata(datasource);
      }},
      {text: 'No'},
    ]);
  };


  const renderItem = ({item, index, section}) => {
    return (
      <TouchableOpacity style={[styles.row, styles.listRow]}
        onPress={() => navigation.navigate('Edit', {index: index, type: section.title, key: item.key,
                                                    grade: item.grade, credits: getCredits(item),
                                                    datastring: JSON.stringify(mydata)})}>
        <View>
          <Text style={styles.rowText}>{item.key}</Text>
          <Text style={styles.smallText}>{getCredits(item)} credits</Text>
        </View>

        <View style={[styles.badge, {backgroundColor: gradecolors[item.grade[0]]}]}>
          <Text style={styles.badgeText}>{item.grade}  ·  {gradepoints[item.grade].toFixed(1)}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar/>
      <Text style={styles.title}>GPA Calculator</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineButton}
          onPress={() => navigation.navigate('Add', {datastring: JSON.stringify(mydata)})}>
          <Text style={styles.outlineText}>+ Add class</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}
          onPress={() => navigation.navigate('Summary', {datastring: JSON.stringify(mydata)})}>
          <Text style={styles.buttonText}>Calculate GPA</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>

        <TouchableOpacity style={styles.outlineButton}
          onPress={() => navigation.navigate('Semester', {index: -1, title: '', datastring: JSON.stringify(mydata)})}>
          <Text style={styles.outlineText}>+ Add semester</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outlineButton} onPress={reset}>
          <Text style={styles.outlineText}>Reset</Text>
        </TouchableOpacity>
      </View>


      <SectionList sections={mydata} renderItem={renderItem}
        renderSectionHeader={({section}) => (
          <TouchableOpacity onPress={() => navigation.navigate('Semester',
              {index: mydata.indexOf(section), title: section.title, datastring: JSON.stringify(mydata)})}>
            <Text style={styles.sectionHeader}>{section.title}  ✎</Text>
          </TouchableOpacity>
        )}


        renderSectionFooter={({section}) => {
          if (section.data.length == 0) {
            return <Text style={styles.emptyText}>No classes yet. Tap + Add class.</Text>;
          }
          return null;
        }}
        ListEmptyComponent={<Text style={styles.emptyText}>No semesters yet. Tap + Add semester.</Text>}/>
    </View>
  );
};

export default Home;
