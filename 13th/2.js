const fs =require('fs');


const write =fs.createWriteStream('output.txt')
write.write('this is written through stream\n');
write.end();

write.on('finish', ()=>{
fs.appendFileSync('output.txt','this is new line\n');

const read =fs.createReadStream('output.txt')
read.on('data', data =>console.log('reading data...'+data));


const writecopy = fs.createWriteStream('copy.txt')
read.pipe(writecopy)});