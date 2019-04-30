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
                this.status = true
                this.robot_url = 'some url goes here'
            }).catch((error) => {
                alert('Something went wrong, please try again')
            })
            this.status = true
            this.robot_url = 'https://app.husarnet.com/husarnet/fc945744c271a125cea12bc5'
        },
        turnOff() {
            let data = { request: 'turnoff', args: { deviceName: this.device_name } }
            axios.post('/', data).then((res) => {
                this.status = false
                this.robot_url = ''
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
