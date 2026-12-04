
import React, {useState} from 'react';
import {Text, TextInput, TouchableOpacity, View, ScrollView} from 'react-native';
import {gradepoints, getCredits, honours} from './Data.js';
import styles from './Styles.js';

const Summary = ({navigation, route}) => {
  const [target, setTarget] = useState('');
  const [left, setLeft] = useState('');

  let mydata = JSON.parse(route.params.datastring);
  let totalPoints = 0;
  let totalCredits = 0;
  let totalClasses = 0;
  let semesterrows = [];

  for (let s = 0; s < mydata.length; s++) {
    let points = 0;
    let credits = 0;
    let classes = mydata[s].data;
    for (let i = 0; i < classes.length; i++) {
      points = points + gradepoints[classes[i].grade] * getCredits(classes[i]);
      credits = credits + getCredits(classes[i]);
    }
    let gpa = '-';
    if (credits > 0) {
      gpa = (points / credits).toFixed(2);
    }
    semesterrows.push(
      <View style={styles.row} key={s}>
        <Text style={styles.rowText}>{mydata[s].title}</Text>
        <Text style={styles.cardTitle}>{gpa}</Text>
      </View>
    );
    totalPoints = totalPoints + points;
    totalCredits = totalCredits + credits;
    totalClasses = totalClasses + classes.length;
  }

  // weighted GPA = sum of (points x credits) / sum of credits
  let overall = '-';
  let label = '';
  if (totalCredits > 0) {
    let gpa = totalPoints / totalCredits;
    overall = gpa.toFixed(2);
    // honours list goes from highest to lowest, so stop at the first one reached
    for (let h = 0; h < honours.length; h++) {
      if (gpa >= honours[h].min) {
        label = honours[h].label;
        break;
      }
    }
  }

  // "What-if": average grade needed in the credits that are left to reach the target
  // needed = (target x (done credits + left credits) - points so far) / left credits
  let whatif = 'Enter a target GPA and the credits you have left.';
  let targetnum = parseFloat(target);
  let leftnum = parseInt(left);
  if (target != '' && (isNaN(targetnum) || targetnum < 0 || targetnum > 4)) {
    whatif = 'Target GPA must be between 0 and 4.';
  } else if (left != '' && (isNaN(leftnum) || leftnum <= 0)) {
    whatif = 'Credits left must be a whole number above 0.';
  } else if (target != '' && left != '') {
    let needed = (targetnum * (totalCredits + leftnum) - totalPoints) / leftnum;
    if (needed > 4) {
      whatif = 'Not possible: you would need ' + needed.toFixed(2) + ', above an A (4.0).';
    } else if (needed <= 0) {
      whatif = 'You already have it, even with all F grades.';
    } else {
      // lowest grade whose points are enough (grades listed from lowest to highest)
      let order = ['F', 'D', 'D+', 'C', 'C+', 'B', 'B+', 'A'];
      let grade = 'A';
      for (let g = order.length - 1; g >= 0; g--) {
        if (gradepoints[order[g]] >= needed) {
          grade = order[g];
        }
      }
      whatif = 'You need an average of ' + needed.toFixed(2) + ' (about ' + grade + ' or better).';
    }
  }

  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.title}>Your GPA</Text>
      <View style={styles.card}>
        <Text style={styles.gpaNumber}>{overall}</Text>
        <Text style={styles.statLabel}>out of 4.00</Text>
        <Text style={styles.honours}>{label}</Text>
        <View style={styles.statRow}>
          <View>
            <Text style={styles.statNumber}>{totalClasses}</Text>
            <Text style={styles.statLabel}>Classes</Text>
          </View>
          <View>
            <Text style={styles.statNumber}>{totalCredits}</Text>
            <Text style={styles.statLabel}>Credits</Text>
          </View>
          <View>
            <Text style={styles.statNumber}>{totalPoints.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Points x credits</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>By semester</Text>
        {semesterrows}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What-if target</Text>
        <Text style={styles.label}>Target GPA</Text>
        <TextInput style={styles.input} placeholder='e.g. 3.5' keyboardType='numeric'
          onChangeText={(text) => setTarget(text)}/>
        <Text style={styles.label}>Credits left to take</Text>
        <TextInput style={styles.input} placeholder='e.g. 3 modules x 4 = 12' keyboardType='numeric'
          onChangeText={(text) => setLeft(text)}/>
        <Text style={styles.resultText}>{whatif}</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Summary;
