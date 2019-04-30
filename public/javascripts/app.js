new Vue({
    el: '#app',
    data: {
        title: 'ROSDS Real Robot CLIENT',
        status: false,
        robot_url: '',
        device_name: 'my_device'
    },
    methods: {
        turnOn() {
            let data = { request: 'turnon', args: { deviceName: this.device_name } }
            axios.post('/', data).then((res) => {
                if (res.data.result) {
                    this.status = true
                    this.robot_url = 'some url goes here'
                } else {
                    alert(res.data.message + ': ' + res.data.details)
                }
            }).catch((error) => {
                alert('Something went wrong, please try again')
            })
        },
        turnOff() {
            let data = { request: 'turnoff', args: { deviceName: this.device_name } }
            axios.post('/', data).then((res) => {
                if (res.data.result) {
                    this.status = false
                    this.robot_url = ''
                } else {
                    alert(res.data.message + ': ' + res.data.details)
                }
            }).catch((error) => {
                alert('Something went wrong, please try again')
            })
        }
    },
    computed: {
        status_text: function () {
            return this.status ? 'Connected' : 'Disconnected'
        },
        robot_url_text: function() {
            return this.robot_url == '' ? '-- none --' : this.robot_url
        }
    }
})
