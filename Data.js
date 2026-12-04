const datasource = [
  {data: [{key: 'C101', grade: 'A', credits: 4}, {key: 'C102', grade: 'B+', credits: 4}], title: 'Semester 1'},
  {data: [{key: 'C201', grade: 'C+', credits: 4}, {key: 'C202', grade: 'A', credits: 2}], title: 'Semester 2'},
];


const gradepoints = {'A': 4, 'B+': 3.5, 'B': 3, 'C+': 2.5, 'C': 2, 'D+': 1.5, 'D': 1, 'F': 0};


const gradecolors = {'A': '#0F9D8A', 'B': '#2563EB', 'C': '#D97706', 'D': '#EA580C', 'F': '#DC2626'};


const defaultcredits = 4;


const getCredits = (item) => {
  if (item.credits == undefined) {
    return defaultcredits;
  }
  return item.credits;
};



const honours = [
  {min: 3.6, label: 'Distinction'},
  {min: 3.2, label: 'Merit'},
  {min: 2.0, label: 'Pass'},
  {min: 0, label: 'Below pass'},
];

export {datasource, gradepoints, gradecolors, defaultcredits, getCredits, honours};
