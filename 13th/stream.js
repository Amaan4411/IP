const fs=require('fs');

const write=fs.createWriteStream('output.txt')
write.write('This is written through wrte stream\n');
write.end();

write.on('finish', () => {
fs.appendFileSync('output.txt','this is a new line\n');

const read=fs.createReadStream('output.txt','utf-8')
read.on('data',data => console.log('reading file...\n'+data))

const writeCopy = fs.createWriteStream('copy.txt')
read.pipe(writeCopy)});