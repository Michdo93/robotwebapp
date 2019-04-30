var express = require('express')
var router = express.Router()
const spawn = require('child_process').spawn

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' })
})

router.post('/', function (req, res) {
  let obj = req.body
  let script = []

  // select script
  switch(obj.request) {
    case 'turnon':
      script = ['./scripts/set_etc_hosts_mode.py', 'RemoteMode', obj.args.deviceName]
      break;
    case 'turnoff':
      script = ['./scripts/set_etc_hosts_mode.py', 'AutoMode', 'marcodellssd']
      break;
    default:
      res.send({ result: false, message: 'No script found!' })
  }

  // execute a script
  const pyprog = spawn('python', script)
  pyprog.stdout.on('data', function (data) {
    console.log('stdout')
    console.log(data.toString())
  })
  pyprog.stderr.on('data', (data) => {
    console.log('stderr')
    console.log(data.toString())
  })

  // return
  res.send({ result: true, message: 'Done!' })
})

module.exports = router
