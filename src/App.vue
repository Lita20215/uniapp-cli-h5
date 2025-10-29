<script>
import getDeviceId from '@/utils/finger.js';
import store from "@/store"
import config from './config'
import {
	getToken
} from '@/utils/auth'

export default {
	onLaunch: function () {
		console.log('00-onLaunch');

		this.initApp()
	},
	onShow: function () {
		console.log('00-onShow');
	},
	methods: {
		// 初始化应用
		initApp() {

			// 初始化应用配置
			this.initConfig()
			// 检查用户登录状态
			this.checkLogin()
		},

		initConfig() {
			this.globalData.config = config
		},
		checkLogin() {
			if (!getToken()) {
				// 一进入页面就游客登陆
				getDeviceId().then(deviceId => {
					store.dispatch('Login', { 'DeviceID': deviceId }).then(res => {
						uni.switchTab({
							url: '/pages/home/index'
						})
					})
				});
			}
		}
	}
}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import "uview-ui/index.scss";
	@import '@/static/scss/index.scss';
	@import '@/common/uni.css';
</style>
