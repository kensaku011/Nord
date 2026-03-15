var http = require('http');
var server = http.createserver();
server.on('request', dorequest);
server.listen(1234);
console.log('server running!');
// リクエストの処理
function dorequest(req, res) {
    res.writehead(200, {'content-type': 'text/plain'});
    res.write('hello world\n');
    res.end();
    }
