// GradePicker.js - re-usable grade dropdown [Week 3 - Picker, custom component with props]
import React from 'react';
import {View} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import styles from './Styles.js';

const GradePicker = ({grade, setGrade}) => {
  return (
    <View style={styles.input}>
      <Picker selectedValue={grade} onValueChange={(value) => setGrade(value)}>
        <Picker.Item label='A (4.0)' value='A'/>
        <Picker.Item label='B+ (3.5)' value='B+'/>
        <Picker.Item label='B (3.0)' value='B'/>
        <Picker.Item label='C+ (2.5)' value='C+'/>
        <Picker.Item label='C (2.0)' value='C'/>
        <Picker.Item label='D+ (1.5)' value='D+'/>
        <Picker.Item label='D (1.0)' value='D'/>
        <Picker.Item label='F (0.0)' value='F'/>
      </Picker>
    </View>
  );
};

export default GradePicker;
