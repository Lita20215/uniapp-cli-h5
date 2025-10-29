<template>
	<view class="order-container">
		<u-sticky offset-top="0" style="top: 0px !important;">
			<view class="tabslist">
				<TabsList :currentVal="selIdx" :list="tabs" @tabClick="tabClick"></TabsList>
			</view>
		</u-sticky>
		<view class="goods-list flex flex-direction align-center">
			<!-- <view height="550px"> -->
			<view class="goods-box" v-for="(item, index) in ordersList" :key="index">
				<view class="goods-status flex justify-between">
					<view class="status-box flex align-center">
						<text class="numberno">订单号：{{ item.orderNo }}</text>
						<image src="/static/images/copy.png" @click="handleCopy(item.orderNo)"></image>
					</view>
					<text class="status">{{ tabsObj[item.status] }}</text>
				</view>
				<view class="goods-item" @click="goToPendPay(item)" v-for="(itemc, index1) in item.items" :key="index1">
					<image class="goods-img" :src="itemc.goodsImage"></image>
					<view class="goods-info">
						<view class="goods-title flex justify-between">
							<view class="title">{{ itemc.goodsName }}</view>
							<view class="price"><text class="symbol">¥</text>{{ itemc.price }}元</view>
						</view>
						<view class="goods-colour flex justify-between">
							<text class="point">{{
								itemc.specs | fommartSpec }}</text>
							<text class="count">x{{ itemc.quantity }}</text>
						</view>
						<view class="goods-point">
							<view class="pointtext">{{ itemc.point * itemc.quantity }}<text>积分+</text><text>{{
								item.totalAmount }}元</text>
							</view>
						</view>
					</view>
				</view>
				<view class="goods-pay flex align-center" :class="item.status == 0 ? 'justify-between' : 'justify-end'">
					<view class="payinfo flex justify-between" v-if="item.status == 0">请在
						<u-count-down :time="180 * 60 * 60" format="HH:mm:ss" autoStart millisecond></u-count-down>
						<text>内支付</text>
					</view>
					<view class="btns flex justify-float: right;">
						<u-button type="info" v-if="item.status == 0 || item.status == 3 || item.status == 4"
							@click="clickClent">联系客服</u-button>
						<u-button type="info" v-if="item.status == 2" @click="clickSend">催发货</u-button>
						<u-button type="info" v-if="item.status == 2" @click="clickClent">极速退款</u-button>
						<u-button type="info" v-if="item.status == 3 || item.status == 4"
							@click="clickWl">查看物流</u-button>
						<u-button class="pay" type="info" @click="goToPendPay(item)"
							v-if="item.status == 0">继续支付</u-button>
					</view>
				</view>
			</view>
			<view class="more-box flex justify-center align-center" v-if="isNoMore" @click="handleMore">
				查看更多
				<u-icon size="15" color="#333333" name="arrow-down"></u-icon>
			</view>
			<!-- 暂无订单 -->
			<view v-show="ordersList && ordersList.length == 0"
				class="noData flex flex-direction justify-center align-center">
				<image src="/static/images/nodata.png" mode=""></image>
				<view class="noData-tip">暂无订单</view>
				<view class="noData-btn" @click="goToChange">去兑换</view>
			</view>
			<!-- </view> -->
		</view>

		<!-- 猜你喜欢 -->
		<view class="like_box">
			<GuessList :indexList="indexList" @goToDetail="goToDetail"></GuessList>
		</view>
		<!-- 悬浮框 -->
		<FloatButton :is-scrolled="isPageScrolled"></FloatButton>
		<!-- 查看物流 -->
		<LogiDetail :show="show" @close="closeWL"></LogiDetail>
	</view>
</template>

<script>
import { ORDERSTATUS } from '@/utils/enum.js';
import OrderAPI from '@/api/system/order.js';
import HomeAPI from '@/api/system/index.js'
import { callBackFloat } from "@/mixins/floatShow.js";
export default {
	mixins: [callBackFloat],
	name: 'order',
	data() {
		return {
			show: false,
			indexList: [],
			queryParams: {
				tags: 16384,
				nameKeyword: '',
				page: 1,
				pageSize: 10
			},
			params: {
				orderNoKeyword: '',
				status: '',// 订单状态
				startTime: '',
				endTime: '',
				page: 1,
				pageSize: 10
			},
			isNoMore: true,
			// 订单状态
			tabs: [{
				id: '',
				name: '全部'
			},
			{
				id: 0,
				name: '待支付'
			}, {
				id: 2,
				name: '待发货'
			}, {
				id: 3,
				name: '待收货'
			},
			{
				id: 4,
				name: '已完成'
			},
			{
				id: 5,
				name: '退款/售后'
			}],
			tabsObj: {
				0: '待支付',
				2: '待发货',
				3: '待收货',
				4: '已完成',
				5: '退款/售后'
			},
			queryParams: {
				page: 1,
				pageSize: 10
			},
			ordersList: [], // 订单列表
			selIdx: 0, // 选中的索引
			// #ifdef H5
			popStateHandler: null,
			// #endif
			clickStatus: false,
		}
	},
	// 提供过滤器
	filters: {
		// 首字母大写过滤器
		fommartSpec(input) {
			let str = ''
			if (input && input.length) {
				let arr = JSON.parse(input);
				str = Object.values(arr).join(',')
			}
			return str
		}
	},
	onPageScroll: function (e) {
		this.floatFunc(e);
	},
	onload() {
		// 获取订单
		this.getAllOrder();
	},
	onHide() {
		// #ifdef H5
		console.log('onHide');
		this.cleanupBrowserBackDetection();
		// #endif
	},

	onShow() {
		// 获取传递的参数
		this.handleParams();
		// 猜你喜欢
		this.queryParams.tags = 16384;
		this.getGoodsList();

		// 仅在 H5 平台执行
		// #ifdef H5
		// console.log('onshow----');
		// this.fromMine = uni.getStorageSync('fromMine');
		// console.log(this.fromMine,'this.fromMine');

		// if (this.fromMine === 'mine') {
		// 	console.log('9000');

		// 	this.initBrowserBackDetection();
		// } else {
		// 	console.log('21e324');

		// 	this.cleanupBrowserBackDetection();
		// }
		// #endif
	},
	onHide() {
		uni.removeStorageSync('orderType');
	},
	// mounted() {
	// 	// 监听浏览器返回事件
	// 	window.addEventListener('popstate', this.onBrowserBack);
	// },

	// beforeDestroy() {
	// 	// 清理事件监听
	// 	window.removeEventListener('popstate', this.onBrowserBack);
	// },

	methods: {
		// onBrowserBack(event) {
		// 	console.log('0000',event);

		// 	// if (uni.getStorageSync('fromMine') === 'mine') {
		// 		// 阻止默认行为
		// 		event.preventDefault();
		// 		// 跳转回 mine 页面
		// 		this.$tab.switchTab('/pages/mine/index');
		// 	// }
		// },
		// #ifdef H5
		initBrowserBackDetection() {
			// 定义返回事件处理函数
			this.popStateHandler = () => {
				console.log('浏览器返回按钮被触发');
				console.log(this.fromMine, 'this.fromMine');

				// 判断是否需要特殊处理
				if (this.fromMine === 'mine') {
					// 先阻止默认行为
					history.pushState(null, '', location.href);

					// 执行自定义返回逻辑
					this.navigateToMinePage();
					this.cleanupBrowserBackDetection();
				}
			};

			// 添加当前页面到历史记录栈
			history.pushState(null, '', location.href);

			// 监听 popstate 事件
			window.addEventListener('popstate', this.popStateHandler);
		},

		cleanupBrowserBackDetection() {
			this.fromMine = '';
			uni.setStorageSync('fromMine', '');
			if (this.popStateHandler) {
				window.removeEventListener('popstate', this.popStateHandler);
				this.popStateHandler = null;
			}
		},

		navigateToMinePage() {
			uni.switchTab({
				url: '/pages/mine/index',
				success: () => {
					console.log('成功返回个人中心');
				},
				fail: (error) => {
					console.error('返回个人中心失败:', error);
					// 失败时返回首页
					uni.switchTab({
						url: '/pages/home/index'
					});
				}
			});
		},
		// #endif
		handleParams() {
			// 接收传参
			this.handleStatus();
			// 获取订单
			this.getAllOrder();
		},
		handleStatus() {
			this.selIdx = 0;
			this.params.status = '';
			const orderType = uni.getStorageSync('orderType');
			if (orderType) {
				this.selIdx = this.tabs.findIndex(item => item.name == orderType);
				this.params.status = this.tabs.filter(item => item.name == orderType)[0].id;
			}
		},
		// 获取全部订单
		getAllOrder() {
			console.log(this.params, 'this.params');
			OrderAPI.getOrderList(this.params).then(res => {
				if (res.data?.items && res.data?.items.length) {
					// 加载更多
					if (this.params.page > 1) {
						this.ordersList = this.ordersList.concat(res.data.items)
					} else {
						this.ordersList = res.data.items;
					}
					this.ordersList = this.ordersList.map(item => {
						// 安全解析 specs 字符串
						let specs = {};
						try {
							if (item.items && item.items.length > 0 && item.items[0].specs) {
								const parsedSpecs = JSON.parse(item.items[0].specs);
								specs = (parsedSpecs && typeof parsedSpecs === 'object' && !Array.isArray(parsedSpecs))
									? parsedSpecs : {};
							}
						} catch (e) {
							console.warn('Failed to parse specs for order item:', item.id, e);
							// 如果解析失败，保持空对象或使用原始值
							specs = {};
						}
						return {
							...item,
							specs: specs,
						}
					})
					// 当前显示数据大于总条数据时显示加载更多
					if (res.data.totalCount > this.params.page * 10) {
						this.isNoMore = true;
					} else {
						this.isNoMore = false;
					}
				} else {
					this.isNoMore = false;
					if (this.params.page == 1) { //改变订单状态时，第一页没有订单，列表要清空
						this.ordersList = [];
					}
				}
				console.log('this.ordersList', this.ordersList);

			})
		},
		handleMore() {
			this.loadmore();
		},
		// 加载更多
		loadmore() {
			this.params.page += 1;
			this.getAllOrder();
		},
		goToDetail(item) {
			// 记录来源页面
			localStorage.setItem('fromPage', this.$page.route);
			this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
		},
		getGoodsList() {
			// this.queryParams.tags = 0;
			HomeAPI.getGoodList(this.queryParams).then(res => {
				if (res.data?.items && res.data?.items.length) {
					// 加载更多
					if (this.queryParams.page > 1) {
						this.indexList = this.indexList.concat(res.data.items)
					} else {
						this.indexList = res.data.items;
					}
				}
			})
		},
		// 去兑换
		goToChange() {
			this.$tab.switchTab(`/pages/point/index`)
		},
		// 复制物流号
		handleCopy(orderNo) {
			uni.setClipboardData({
				data: orderNo,
				success: () => {
					uni.showToast({
						title: '已复制',
						icon: 'none'
					});
				}
			});
		},
		// 联系客服
		clickClent() {
			uni.navigateTo({
				url: `/pages/ContactPage/index`
			})
		},
		// 催发货
		clickSend() {
			uni.showToast({
				title: '已帮你通知商家尽快发货',
				icon: 'none'
			});
		},
		// 查看物流
		clickWl() {
			this.show = true;
		},
		closeWL() {
			this.show = false;
		},
		// 去页面
		goToPendPay(item) {
			switch (item.status) {
				case 0: // 待支付
					uni.navigateTo({
						url: `/pages/pendingPay/index?orderId=${item.id}&orderNo=${item.orderNo}`
					})
					break
				case 2: // 待发货
					uni.navigateTo({
						url: `/pages/pendingReceipt/index?orderId=${item.id}&orderNo=${item.orderNo}&status=${item.status}`
					})
					break
				case 3: // 待收货
					uni.navigateTo({
						url: `/pages/pendingReceipt/index?orderId=${item.id}&orderNo=${item.orderNo}&status=${item.status}`
					})
					break
				default:
					uni.navigateTo({
						url: `/pages/pendingReceipt/index?orderId=${item.id}&orderNo=${item.orderNo}&status=${item.status}`
					})
					break;
			}
		},
		tabClick(val) {
			// this.clickStatus = true;
			console.log(val, 'val');
			this.params.status = val.id;
			this.params.page = 1;
			this.ordersList = [];
			this.isNoMore = false;
			uni.pageScrollTo({
				scrollTop: 0, // 当前页面滚动回到顶部
				duration: 300
			});
			this.getAllOrder();
		},
		goToPoint() {
			this.$tab.switchTab(`/pages/point/index`)
		},
	}
}
</script>

<style lang="scss" scoped>
.order-container {
	.tabslist {
		width: 100%;
		position: relative;
		background: #fff;
		height: 85rpx;
	}

	/* 商品列表 */
	.goods-list {
		width: 100%;
		background-color: #f5f5f5;

		.goods-box {
			width: 100%;
			background-color: #fff;
			padding: 25rpx;
			margin-top: 20rpx;

			.goods-status {
				.status-box {
					.numberno {
						font-weight: 400;
						font-size: 28rpx;
						color: #333333;
						margin-right: 15rpx;
					}

					image {
						width: 23rpx;
						height: 23rpx;
					}
				}

				.status {
					font-size: 28rpx;
					color: #FF4143;
				}
			}

			.goods-item {
				display: flex;
				padding: 20rpx 0;
				background: #fff;
				border-radius: 30rpx;
				margin-top: 20rpx;

				.goods-img {
					width: 154rpx;
					height: 154rpx;
					background: #ccc;
					border-radius: 20rpx;
					margin-right: 20rpx;
				}

				.goods-info {
					min-width: 0;
					flex: 1;
					display: flex;
					flex-direction: column;
					justify-content: space-around;

					.goods-title {
						width: 100%;

						.title {
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
							font-size: 30rpx;
							color: #333333;
						}

						.price {
							// width: 100px;
							font-weight: bold;
							font-size: 30rpx;
							color: #353535;
							white-space: nowrap;

							.symbol {
								font-size: 24rpx;
							}
						}
					}

					.goods-colour {
						font-size: 26rpx;
						color: #9B9B9B;

						.point {}

						.count {}
					}

					.goods-point {
						.pointtext {
							font-weight: bold;
							font-size: 35rpx;
							color: #FF4143;

							text:nth-child(1) {
								font-size: 24rpx;
								color: #FF4143;
								font-weight: normal;
							}

							text:nth-child(2) {
								font-size: 24rpx;
								color: #9B9B9B;
								font-weight: normal;
							}
						}
					}
				}
			}

			.goods-pay {
				width: 100%;

				.payinfo {
					font-size: 30rpx;
					color: #333333;

					.u-count-down {
						padding: 3rpx 5rpx 0;

						::v-deep .u-count-down__text {
							color: #FF0000 !important;
						}
					}

					text {}
				}

				.btns {

					.u-button {
						width: 160rpx;
						height: 66rpx;
						margin-left: 20rpx;
						background-color: #f5f5f5;
						border-radius: 10rpx;
						border: none;
					}

					.u-button.pay {
						color: #FF0000;
						background-color: #ffdde6;
					}
				}
			}
		}

		// 查看更多
		.more-box {
			width: 100%;
			height: 70rpx;
			line-height: 70rpx;
			font-size: 28rpx;
			color: #333333;
			text-align: center;

			.u-icon {
				margin-left: 5px;
			}
		}

		.noData {
			width: 710rpx;
			height: 659.8rpx;
			background-color: #fff;
			margin-top: 22rpx;
			border-radius: 20rpx;

			image {
				width: 297.8rpx;
				height: 247rpx;
			}

			.noData-tip {
				font-size: 33rpx;
				color: #929292;
				margin-top: 47rpx;
			}

			.noData-btn {
				width: 289.4rpx;
				height: 73.7rpx;
				margin-top: 31rpx;
				line-height: 73.7rpx;
				color: #fff;
				border-radius: 40rpx;
				text-align: center;
				background-image: linear-gradient(45deg, #fd9404, #ff0000);
			}
		}
	}

	.like_box {
		padding: 0 22rpx 0;
	}
}
</style>