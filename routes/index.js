var express = require('express')
var router = express.Router()
const spawn = require('child_process').spawn
const spawnSync = require('child_process').spawnSync

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' })
})

router.get('/status', function (req, res, next) {
  res.send({
    result: true,
    message: '',
    details: '',
    data: {}
  })
})

router.post('/', function (req, res) {
  let obj = req.body
  let script = []

  // select and execute script
  switch(obj.request) {
    // Turn ON
    case 'turnon':
      res.send(turnOn(obj.args.deviceName))
      return // break

    // Turn OFF
    case 'turnoff':
      res.send(turnOff(obj.args.deviceName))
      return // break

    // None
    default:
      res.send({ result: false, message: 'No script found!' })
      return
  }

  // return
  res.send({ result: true, message: 'Done!' })
})

const turnOn = function(deviceName) {
  // change /etc/hosts
  script = ['./scripts/set_etc_hosts_mode.py', 'RemoteMode', deviceName]
  ret = executeSyncScript(script[0], script.splice(1))
  if (![0, null].includes(ret.output) || (ret.error != undefined)) {
    return {
      result: false,
      message: 'Something went wrong, please try again or contact us',
      details: ret.err
    }
  }

  // get URL
  script = './scripts/husarnet_url.sh'
  ret = executeSyncScript(script)
  if (![0, null].includes(ret.output) || (ret.error != undefined)) {
    return {
      result: false,
      message: 'Something went wrong, please try again or contact us',
      details: ret.err
    }
  }

  // Done
  return {
    result: true,
    message: 'Success',
    details: '',
    data: { url: ret.err.split(' ')[2] }
  }
}

const turnOff = function(deviceName) {
  // change /etc/hosts
  script = ['./scripts/set_etc_hosts_mode.py', 'AutoMode', deviceName]
  ret = executeSyncScript(script[0], script.splice(1))
  if (![0, null].includes(ret.output) || (ret.error != undefined)) {
    return {
      result: false,
      message: 'Something went wrong, please try again or contact us',
      details: ret.err + ret.error
    }
  }

  // Done
  return {
    result: true,
    message: 'Success',
    details: ''
  }
}

const executeSyncScript = function(script) {
  console.log(script)
  let ret = spawnSync(script)
  obj = {
    output: ret.status,
    out: ret.stdout == null ? '' : ret.stdout.toString(),
    err: ret.stderr == null ? '' : ret.stderr.toString()
  }
  console.log(obj)
  return obj
}

module.exports = router
