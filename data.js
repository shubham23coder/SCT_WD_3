const allCategories = [
  { id:'science', name:'Science', icon:'🔬' },
  { id:'history', name:'History', icon:'🏛️' },
  { id:'tech', name:'Technology', icon:'💻' },
  { id:'geo', name:'Geography', icon:'🌍' }
];

const questionBank = {

science:[
{
type:'single',
q:'What is the chemical symbol for Gold?',
opts:['Au','Ag','Go','Gd'],
ans:[0]
},
{
type:'single',
q:'What planet is called the Red Planet?',
opts:['Mars','Venus','Earth','Jupiter'],
ans:[0]
}
],

history:[
{
type:'single',
q:'In which year did India gain independence?',
opts:['1945','1946','1947','1948'],
ans:[2]
}
],

tech:[
{
type:'single',
q:'What does CPU stand for?',
opts:[
'Central Processing Unit',
'Computer Processing Unit',
'Central Program Unit',
'Core Processing Unit'
],
ans:[0]
}
],

geo:[
{
type:'single',
q:'Capital of France?',
opts:['London','Berlin','Paris','Rome'],
ans:[2]
}
]

};