<template>
	<view class="point-container">
		<!-- 上半部分 -->
		<view class="good_detail">
			<view class="banner">
				<Header leftIconColor="#333" :showleftIcon="false">
					<view class="search flex align-center">
						<view class="search-box flex align-center">
							<view class="formBox" @click="handleSearch">
								<!-- <u--form :borderBottom="false" labelPosition="left" :model="model1" ref="uForm">
									<u-form-item leftIcon="search"
										:leftIconStyle="{ color: '#444444', fontSize: '24px' }" label=" "
										prop="model1.form.keyword" :borderBottom="false" ref="item1"
										@click="handleSearch">
										<u--input clearable placeholder="请输入" v-model="model1.form.keyword"
											border="none"></u--input>
									</u-form-item>
								</u--form> -->
								<u-icon size="25" color="#333333" name="search"></u-icon>
								<Swiper :isVertical="true" height="62rpx">
									<swiper-item class="exchangedInfo flex align-center"
										v-for="(item, index) in goodsHeader" :key="index">
										<view class="title">{{ item.goodsName }}</view>
									</swiper-item>
								</Swiper>
							</view>
							<view class="righticon" @click="handleSearch">搜索</view>
						</view>
						<view class="clienticon flex justify-center">
							<image src="/static/images/tabbar/client.png" @click="clickClient(index)">
							</image>
						</view>
					</view>
				</Header>
			</view>

			<view class="good_infos">
				<view class="good_title flex align-center justify-between">
					<view class="jifen">{{ userPoint }}<text>积分</text></view>
					<view class="good_btn" @click="handleChange">
						立即兑换
					</view>
				</view>
				<view class="good_text flex align-center">
					<image src="/static/images/tixing.png">
					</image>
					预估抵扣 <text>{{ surMoney }}</text>元，即将过期，避免失效请尽快使用！
				</view>
				<view class="good_sell flex justify-between">
					<view class="sell_item">
						<Swiper :isVertical="true" height="50rpx">
							<swiper-item class="exchanged_info flex align-center" v-for="(item, index) in directlyList"
								:key="index">
								<image :src="item.url" mode=""></image>
								<view class="title">{{ item.title }}</view>
							</swiper-item>
						</Swiper>
					</view>
					<view class="sell_time flex align-center">
						<view>
							<CountDown></CountDown>
						</view>
						<!-- <u-count-down :time="30 * 60 * 60 * 100" format="HH:mm:ss:SSS" autoStart
							millisecond></u-count-down> -->
						<text>后失效</text>
					</view>
				</view>
			</view>
		</view>
		<!-- 分类选择 -->
		<!-- <u-sticky offset-top="0" style="top: 45px !important;" v-if="!isSticky"> -->
		<view class="tabslist tabsBox">
			<TabsList :currentVal="selIdx" :list="tabs" @tabClick="tabClick"></TabsList>
		</view>
		<!-- </u-sticky> -->
		<!-- 吸顶头部 -->
		<u-sticky offset-top="0" style="top: 0 !important;background:#fff" v-if="isSticky">
			<view class="sticky_header">
				<Header leftIconColor="#333" :showleftIcon="false">
					<view class="search flex align-center">
						<view class="search-box flex align-center">
							<view class="formBox" @click="handleSearch">
								<!-- <u--form :borderBottom="false" labelPosition="left" :model="model1" ref="uForm">
									<u-form-item leftIcon="search"
										:leftIconStyle="{ color: '#444444', fontSize: '24px' }" label=" "
										prop="model1.form.keyword" :borderBottom="false" ref="item1"
										@click="handleSearch">
										<u--input clearable placeholder="请输入" v-model="model1.form.keyword"
											border="none"></u--input>
									</u-form-item>
								</u--form> -->
								<u-icon size="25" color="#333333" name="search"></u-icon>
								<Swiper :isVertical="true" height="62rpx">
									<swiper-item class="exchangedInfo flex align-center"
										v-for="(item, index) in goodsHeader" :key="index">
										<view class="title">{{ item.goodsName }}</view>
									</swiper-item>
								</Swiper>
							</view>
							<view class="righticon" @click="handleSearch">搜索</view>
						</view>
						<view class="clienticon flex justify-center">
							<image src="/static/images/tabbar/client.png" @click="clickClient(index)">
							</image>
						</view>
					</view>
				</Header>
			</view>
			<view class="tabslist marginTop">
				<TabsList :currentVal="selIdx" :list="tabs" @tabClick="tabClick"></TabsList>
			</view>
		</u-sticky>

		<!-- 下半部分列表 -->
		<view class="list-content">
			<view class="list">
				<u-list height="100%" @scrolltolower="scrolltolower">
					<ScrollList :list="indexList" @goToDetail="goToDetail"></ScrollList>
				</u-list>
			</view>
		</view>
		<!-- 悬浮按钮 -->
		<FloatButton :is-scrolled="isPageScrolled"></FloatButton>
	</view>
</template>
<script>
import storage from '@/utils/storage';
import HomeAPI from '@/api/system/index.js';
import { GOODTAGS } from '@/utils/enum.js';
import { callBackFloat } from "@/mixins/floatShow.js";
export default {
	mixins: [callBackFloat],
	name: 'point',
	data() {
		return {
			scrollTop: '',//滚动距离
			isSticky: false,
			bannerList: [],
			tabs: GOODTAGS,
			userPoint: storage.get('user_point') || 0,
			directlyList: [{
				url: '/static/images/avatar1.png',
				title: '**1分钟前兑换了周六福幸运四叶草'
			}, {
				url: '/static/images/avatar2.png',
				title: '**3分钟钱兑换了四叶草吊坠'
			}, {
				url: '/static/images/avatar3.png',
				title: '**2分钟前兑换了贵妇面霜'
			}, {
				url: '/static/images/avatar1.png',
				title: '**5分钟钱兑换了扫地机器人'
			}],
			goodsHeader: [], // 热销榜-头-列表
			queryParams: {
				tags: 2,
				nameKeyword: '',
				page: 1,
				pageSize: 10
			},
			selIndex:0,
			indexList: [],
			selIdx: 0,
			targetScrollTop: 0,
			model1: {
				form: {
					keyword: ''
				}
			},
		}
	},
	computed: {
		surMoney() {
			return (this.userPoint / 100).toFixed(0);
		},
	},
	onPageScroll: function (e) {
		this.floatFunc(e);
		this.scrollTop = e.scrollTop
		if (this.scrollTop > this.targetScrollTop + 1) {
			this.isSticky = true
		} else {
			this.isSticky = false
		}
	},
	onLoad() {
		if (this.tabs && this.tabs.length) {
			this.tabs[0].name = '限时抢兑';
		}
	},
	onShow() {
		this.getGoodsList();
		// 获取商品热销榜
		this.getGoodsHeader();
	},
	mounted() {
		// 一进入页面就获取高度
		const query = uni.createSelectorQuery().in(this);
		query.select('.good_detail').boundingClientRect((rect) => {
			console.log(rect, 'good_detail rect');
			if (rect) {
				// 滚动到 good_detail 元素底部的位置
				this.targetScrollTop = rect.height;
			}
		}).exec();
	},
	methods: {

		// 立即兑换
		handleChange() {
			uni.pageScrollTo({
				scrollTop: this.targetScrollTop,
				duration: 300
			});
		},
		handleSearch() {
			this.$tab.navigateTo(`/pages/search/index?keyword=${this.model1.form.keyword}`)
		},
		// 去客服
		clickClient() {
			uni.navigateTo({
				url: '/pages/ContactPage/index'
			})
		},
		tabClick(obj) {
			console.log(obj, 'obj');
			this.selIdx = obj.index;
			this.queryParams.tags = obj.id;
			this.queryParams.page = 1;
			this.indexList = [];
			this.getGoodsList()
		},
		handleScroll(e) {
			console.log(e, 'ee111');

		},
		goToDetail(item) {
			setTimeout(() => {
				// 记录来源页面
				localStorage.setItem('fromPage', this.$page.route);
				this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
			});
		},
		// 排行榜
		getGoodsHeader() {
			HomeAPI.getGoodList({...this.queryParams,tags: 2048}).then(res => {
				console.log(res, 'res3355');
				if (res.data?.items && res.data?.items.length) {
					this.goodsHeader = res.data.items;
				}
			})
		},
		// 获取商品
		getGoodsList() {
			HomeAPI.getGoodList(this.queryParams).then(res => {
				console.log(res, 'res33');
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
		// 上滑加载更多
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
.point-container {

	// position: relative;
	// 搜索框的样式
	.search {
		padding: 20rpx;
		// position: absolute;
		// top: 10rpx;
		margin-top: 20rpx;

		.search-box {
			flex: 1;
			height: 62rpx;
			border-radius: 35rpx;
			padding-left: 8px;
			background: #fff;

			.formBox {
				width: 100%;
				height: 62rpx;
				display: flex;
				align-items: center;

				::v-deep .u-form-item {
					width: 100% !important;
					height: 62rpx;
					line-height: 68rpx;
				}

				::v-deep .u-form-item__body {
					padding: 0 !important;
					padding-top: 1px !important;
					height: 62rpx;
				}
			}

			.righticon {
				width: 105rpx;
				height: 62rpx;
				line-height: 60rpx;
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

	// 头部样式
	.good_detail {
		border-bottom: 1px solid #f5f5f5;

		.banner {
			width: 100%;
			height: 400rpx;
			background-image: url('/static/images/banner2.png');
			background-size: 100% 100%;
		}

		.good_infos {
			// height: 240rpx;
			padding: 19rpx;
			background: #fff;

			.good_title {
				font-weight: bold;
				font-size: 33rpx;
				color: #333333;
				margin-top: 10rpx;

				.jifen {
					font-weight: bold;
					font-size: 60rpx;
					color: #FF2425;

					text {
						font-size: 30rpx;
					}
				}

				.good_btn {
					width: 178rpx;
					height: 55rpx;
					line-height: 55rpx;
					text-align: center;
					font-weight: bold;
					font-size: 28rpx;
					color: #FFFFFF;
					border-radius: 25rpx;
					background-image: linear-gradient(to right, #ff0000 50%, #fd9404);
				}

			}

			.good_text {
				margin-top: 15rpx;
				font-size: 24rpx;
				color: #0F0F0F;

				image {
					width: 66rpx;
					height: 32rpx;
					margin-right: 11rpx;
				}

				text {
					color: #FF002C;
					margin: 0 5px;
				}
			}

			.good_sell {
				width: 100%;
				height: 50rpx;
				margin-top: 25rpx;

				.sell_item {
					width: 368rpx;
					height: 50rpx;
					border-radius: 25rpx;
					background: rgba(0, 0, 0, 0.3);
				}

				.exchanged_info {
					height: 50rpx;
					padding: 0 17rpx;

					image {
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
						background-color: #000000;
					}

					.title {
						font-size: 20rpx;
						color: #fff;
						margin-left: 11rpx;
					}
				}

				.sell_time {
					font-size: 30rpx;
					color: #222222;

					view {
						margin-top: 2px;
					}
				}

				.u-count-down {
					margin-top: 12rpx;

					::v-deep .u-count-down__text {
						font-size: 30rpx !important;
						color: #222222 !important;
					}
				}
			}
		}
	}

	// 轮播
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

	// 列表样式
	.list-content {
		width: 100%;
		padding: 0px 20rpx 0;
		box-sizing: border-box;
		background: #f5f5f5;
		margin-top: 20rpx;

		.list {
			width: 100%;
			padding-bottom: 100px;
		}
	}

	.tabslist {
		width: 100%;
		position: relative;
		background: #fff;
		height: 110rpx;
	}

	.marginTop {
		margin-top: 10rpx;
	}

	.sticky_header {
		// padding: 21px 0 31rpx;
		background: #fff;

		.search-box {
			background: #F2F2F2;
		}
	}

}
</style>