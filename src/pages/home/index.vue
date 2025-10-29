<template>
	<view class="home-container">
		<!-- 搜索栏 -->
		<u-sticky offset-top="0" style="width:100%;top: 0 !important;"
			:style="{ background: isSticky ? '#fff' : '#f5f5f5' }">
			<view class="search flex align-center">
				<view class="search-box flex align-center" :style="{ background: isSticky ? '#f5f5f5' : '#fff' }">
					<view class="formBox" @click="handleSearch">
						<!-- <u--form :borderBottom="false" labelPosition="left" :model="model1" ref="uForm">
							<u-form-item leftIcon="search" :leftIconStyle="{ color: '#444444', fontSize: '24px' }"
								label=" " prop="model1.form.keyword" :borderBottom="false" ref="item1"
								@click="handleSearch">
								<u--input clearable placeholder="请输入" v-model="model1.form.keyword"
									border="none"></u--input>
							</u-form-item>
						</u--form> -->
						<u-icon size="25" color="#333333" name="search"></u-icon>
						<Swiper :isVertical="true" height="68rpx">
							<swiper-item class="exchangedInfo flex align-center" v-for="(item, index) in goodsHeader"
								:key="index">
								<view class="title">{{ item.goodsName }}</view>
							</swiper-item>
						</Swiper>
					</view>
					<view class="righticon" @click="handleSearch">搜索</view>
				</view>
				<view class="clienticon flex justify-center" @click="clickClient">
					<image src="/static/images/tabbar/client.png">
					</image>
				</view>
			</view>
			<!-- 分类选择 -->
			<TabsList :currentVal="selIdx" :list="tabs" @tabClick="tabClick" width="85%">
				<view class="moreIcon flex align-center" @click="handleOpenTag">
					<text>分类</text>
					<view class="icon"></view>
				</view>
			</TabsList>
		</u-sticky>
		<!-- banner图 -->
		<view class="banner">
			<swiper class="swiper" circular indicator-active-color="rgba(0, 0, 0, .5)" :autoplay="true"
				:indicator-dots="showDot">
				<swiper-item v-for="(item, index) in bannerList" :key="index">
					<image :src="item.url">
					</image>
				</swiper-item>
			</swiper>
		</view>
		<!-- 商品列表 -->
		<view class="list-content">
			<view class="list">
				<u-list height="100%" @scrolltolower="scrolltolower">
					<ScrollList :list="goodList" @goToDetail="goToDetail"></ScrollList>
				</u-list>
				<view class="more-text" v-show="isNoMore">没有更多数据</view>
			</view>
		</view>
		<!-- 备案号 -->
		<view class="footer-text">浙ICP备2024089118号-2</view>
		<!-- 标签弹框 -->
		<u-popup :show="showTag" mode="top" :round="10" @close="closeTag">
			<view class="tag_box">
				<view class="tagName" @click="handleSelect(item, index)" v-for="(item, index) in tabs" :key="index"
					:class="{ tagActive: selIdx == index ? true : '' }">{{ item.name }}</view>
			</view>
		</u-popup>
		<FloatButton :is-scrolled="isPageScrolled"></FloatButton>
	</view>
</template>
<script>
import { GOODTAGS } from '@/utils/enum.js';
import getDeviceId from '@/utils/finger.js';
import HomeAPI from '@/api/system/index.js';
import store from "@/store";
import storage from '@/utils/storage';
import { callBackFloat } from "@/mixins/floatShow.js";
export default {
	mixins: [callBackFloat],
	data() {
		return {

			isNoMore: true,
			scrollTop: '',//滚动距离
			isSticky: false,
			isScrolling: false, // 是否正在滚动
			showTag: false,
			selIdx: 0,
			model1: {
				form: {
					keyword: ''
				}
			},
			queryParams: {
				tags: 2,
				nameKeyword: '',
				page: 1,
				pageSize: 10
			},
			goodsHeader: [], // 热销榜-头-列表
			tabs: GOODTAGS,
			goodList: [],
			scrollTop: 0,
			bannerList: [{
				url: '/static/images/banner/banner2.png',
			}, {
				url: '/static/images/banner/banner1.png',
			}],

		}
	},
	computed: {
		showDot() {
			return this.bannerList && this.bannerList.length > 1 ? true : false;
		},
	},
	onLoad() {
		this.queryParams = {
			tags: 2,
			NameKeyword: this.model1.form.keyword,
			page: 1,
			pageSize: 10
		}

		// 一进入页面就游客登陆
		if (!storage.get('Device_ID')) {
			getDeviceId().then(deviceId => {
				store.dispatch('Login', { 'DeviceID': deviceId }).then(res => {
					// 获取banner列表
					this.getBannerAll();
					// 获取商品列表
					this.getGoodsList();
				})
			})
		} else {
			// 获取banner列表
			this.getBannerAll();
			// 获取商品列表
			this.getGoodsList();
			// 获取商品热销榜
			this.getGoodsHeader();
		}

	},

	onPullDownRefresh() {
		this.getBannerAll();
		setTimeout(() => {
			this.queryParams.tags = this.tabs && this.tabs.length > 0 ? this.tabs[0].id : ''
			this.queryParams.page = 1;
			this.goodList = [];
			this.getGoodsList();
			uni.stopPullDownRefresh();
		}, 500);
	},
	onPageScroll: function (e) {
		this.floatFunc(e);
		this.scrollTop = e.scrollTop
		if (this.scrollTop > 140) {
			this.isSticky = true
		} else {
			this.isSticky = false
		}
	},
	methods: {
		// 列表被下拉
		onPulling(e) {
			console.log(e);
		},
		// 下拉被刷新
		onRefresh() {
			console.log('999');
		},
		// 去客服
		clickClient() {
			uni.navigateTo({
				url: '/pages/ContactPage/index'
			})
		},
		handleSearch() {
			this.$tab.navigateTo(`/pages/search/index?keyword=${this.model1.form.keyword}`)
		},
		tabClick(obj, index) {
			this.selIdx = obj.index;
			this.querySearch(obj);
		},
		querySearch(obj) {
			this.queryParams.tags = obj.id;
			this.queryParams.page = 1;
			this.goodList = [];
			this.getGoodsList()
		},
		goToDetail(item) {
			setTimeout(() => {
				// 记录来源页面
				localStorage.setItem('fromPage', this.$page.route);
				this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
			}, 500);
		},

		handleSelect(obj, index) {
			console.log(obj, 'obj11');
			this.selIdx = index;
			this.querySearch(obj);
		},
		// 展开标签
		handleOpenTag() {
			this.showTag = true;
		},
		closeTag() {
			this.showTag = false;
		},
		// 排行榜
		getGoodsHeader() {
			this.queryParams.tags = 2048;
			HomeAPI.getGoodList(this.queryParams).then(res => {
				console.log(res, 'res3355');
				if (res.data?.items && res.data?.items.length) {
					this.goodsHeader = res.data.items;
				}
			})
		},
		// 获取banner列表
		getBannerAll() {
			HomeAPI.getBanner({}).then(res => {
				if (res.data && res.data.length) {
					this.bannerList = res.data.map((item) => {
						if (item.status) {
							return {
								url: item.bannerUrl,
							}
						}
					})
				}
			})
		},
		// 商品列表
		getGoodsList() {
			// this.queryParams.tags = 0;
			HomeAPI.getGoodList(this.queryParams).then(res => {
				console.log(res, 'res33');
				if (res.data?.items && res.data?.items.length) {
					// 加载更多
					if (this.queryParams.page > 1) {
						this.goodList = this.goodList.concat(res.data.items)
					} else {
						this.goodList = res.data.items;
					}
				} else {
					this.isNoMore = true;
				}
			})
		},
		scrolltolower(e) {
			this.loadmore();
		},
		// 触底加载更多
		loadmore() {
			this.queryParams.page += 1;
			this.getGoodsList();
		},
	}
}
</script>
<style lang="scss" scoped>
.home-container {
	width: 100%;
	height: auto;
	box-sizing: border-box;
	background: #F5F5F5;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	position: relative;
	padding-bottom: 100px;

	// 搜索框样式
	.search {
		width: 100%;
		padding: 15px 20rpx 0;

		.search-box {
			flex: 1;
			height: 68rpx;
			border-radius: 35rpx;
			padding-left: 8px;
			background: #fff;

			.formBox {
				width: 89%;
				height: 68rpx;
				display: flex;
				align-items: center;

				::v-deep .u-form-item {
					width: 100% !important;
					height: 68rpx;
					line-height: 68rpx;
				}

				::v-deep .u-form-item__body {
					padding: 0 !important;
					padding-top: 1px !important;
					height: 68rpx;
				}

				.exchangedInfo {
					height: 50rpx;
					padding: 0 17rpx;

					image {
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
					}

					.title {
						font-size: 28rpx;
						color: #9E9E9E;
						margin-left: 11rpx;
					}
				}
			}

			.righticon {
				width: 105rpx;
				height: 68rpx;
				line-height: 68rpx;
				text-align: center;
				color: #fff;
				background-color: #FF6500;
				font-size: 28rpx;
				border-radius: 0 30rpx 30rpx 0;
			}
		}

		.clienticon {
			width: 79rpx;
			height: 38rpx;

			image {
				width: 40rpx;
				height: 100%;
			}
		}
	}

	.moreIcon {
		// width: 120rpx;
		color: #FF6500;
		font-size: 30rpx;
		position: absolute;
		right: 10px;

		/* 圆角值 */
		.icon {
			width: 0;
			height: 0;
			border-left: 5px solid transparent;
			/* 左边透明 */
			border-right: 5px solid transparent;
			/* 右边透明 */
			border-top: 8px solid #FF6500;
			/* 上边为三角形的颜色 */
			border-radius: 4px;

			margin-left: 5px;
			margin-top: 3px;
		}
	}

	// banner图样式
	.banner {
		width: 100%;
		height: 300rpx;
		padding: 20rpx;
		margin-bottom: 20px;

		.swiper {
			width: 100%;
			height: 300rpx;
			border-radius: 20px;

			image {
				width: 100%;
				height: 100%;
				border-radius: 20rpx;
			}
		}
	}

	// 列表样式
	.list-content {
		width: 100%;
		padding: 0px 20rpx 20px;
		box-sizing: border-box;
		background: #f5f5f5;

		.list {
			width: 100%;
			// padding-bottom: 40px;

			.more-text {
				font-size: 25rpx;
				text-align: center;
				color: #414141;
				margin-top: 10px;
			}
		}
	}

	// 标签弹框
	.tag_box {
		width: 100%;
		background: #fff;
		display: flex;
		// justify-content: space-around;
		flex-wrap: wrap;
		padding: 10px 0;
		border-radius: 20px;

		.tagName {
			width: 216rpx;
			height: 82rpx;
			line-height: 82rpx;
			text-align: center;
			color: #333333;
			background-color: #f5f5f5;
			border-radius: 15rpx;
			margin-bottom: 15rpx;
			margin-top: 15rpx;
			margin-left: 22rpx;
		}


		.tagActive {
			border: 1px solid #FF6500;
			background-color: #FFF8F3;
			color: #FF6500;
		}
	}

	.footer-text {
		text-align: center;
		font-size: 24rpx;
		color: #888888;
		position: absolute;
		bottom: 95px;
	}

}
</style>