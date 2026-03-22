const {graphql} = require('graphql');
const readline = require('readline');
const mySchema = require('./schema/main');

const rli = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rli.question('Client request: ', inputQuery => {
    graphql({
        schema: mySchema,
        source: inputQuery
    }).then(result => {
        console.log('Server answer:', result.data);
    }).catch(err => console.error(err));

    rli.close();
});
