const college = {
    name: 'vnc',
    class: ['11', '12'],
    events: ['bok fair', 'science fair', 'bijoy dibos'],
    unique: {
        color: 'blue',
        result: {
            gpa: 5,
            merit: 'top'
        }

    }
    

}
console.log(college.name)
console.log(college.unique)
console.log(college.unique.color)
console.log(college.unique.result.gpa)
college.unique.result.merit = 'top tp top top';
console.log(college.unique.result.merit);
college.events[1] ='16th december';
console.log(college.events[1])
delete college.class;
console.log(college);