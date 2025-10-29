<template>
	<view class="hotSale-container">
		<view class="top-banner flex flex-direction align-center">
			<text class="title">今日已省 <text class="num">268000</text> 元</text>
			<!-- 排行榜名次区域 -->
			<view class="ranking-box">
				<view class="ranking-item flex flex-direction align-center" @click="goToDetail(secondGood)">
					<view class="item-bg">
						<image :src="secondGood.goodsCover"></image>
					</view>
					<text class="item-name">{{ secondGood.goodsName }}</text>
					<text class="item-rank">第2名</text>
				</view>
				<view class="ranking-item flex flex-direction align-center" @click="goToDetail(firstGood)">
					<view class="item-bg">
						<image :src="firstGood.goodsCover"></image>
					</view>
					<text class="item-name">{{ firstGood.goodsName }}</text>
					<text class="item-rank">第1名</text>
				</view>
				<view class="ranking-item flex flex-direction align-center" @click="goToDetail(thirdGood)">
					<view class="item-bg">
						<image :src="thirdGood.goodsCover"></image>
					</view>
					<text class="item-name">{{ thirdGood.goodsName }}</text>
					<text class="item-rank">第3名</text>
				</view>
			</view>
		</view>
		<!-- 吸顶头部 -->
		<u-sticky offset-top="0" style="top: 0 !important;background:#fff" v-if="isSticky">
			<view class="top-banner1 fixed-header">
				<view class="tab-bar marginTop">
					<view class="tab-item" :class="{ active: currentTab === 'hot' }" @click="switchTab('hot')">
						疯抢榜
					</view>
					<view class="tab-item" :class="{ active: currentTab === 'new' }" @click="switchTab('new')">
						新品榜
					</view>
				</view>
			</view>
		</u-sticky>
		<!-- 标签切换区域 -->
		<view class="tab-bar tabDetail" ref="detail">
			<view class="tab-item" :class="{ active: currentTab === 'hot' }" @click="switchTab('hot')">
				疯抢榜
			</view>
			<view class="tab-item" :class="{ active: currentTab === 'new' }" @click="switchTab('new')">
				新品榜
			</view>
		</view>

		<!-- 商品列表区域 -->
		<view class="goods-list">
			<view class="goods-item" v-for="(item, index) in goodsList" :key="index">
				<image class="goods-img" :src="item.goodsCover"></image>
				<view class="goods-info" @click="goToDetail(item)">
					<text class="goods-title">{{ item.goodsName }}</text>
					<text class="goods-sold">已兑换{{ formatNumber(item.saleNum) }}</text>
					<view class="goods-user">
						<Swiper :isVertical="true" height="53rpx">
							<swiper-item class="user-info flex align-center" v-for="(item, index) in item.directlyList"
								:key="index">
								<view class="title">{{ item.title }}</view>
							</swiper-item>
						</Swiper>
					</view>
					<view class="goods-price">
						<text class="point">{{ formatPoint(item.exchangeInfo) }}积分</text>
						<text class="rmb">¥{{ formatPrice(item.skus) }}元</text>
					</view>
				</view>
				<image class="ranking-icon" :src="returnRankIcon(index)"></image>
			</view>
		</view>

		<!-- 其他榜单 -->
		<div class="moreGoods">
			<GuessList title="其他上榜商品推荐" :indexList="moreGoodsList" @goToDetail="goToDetail"></GuessList>
		</div>
		<!-- 悬浮按钮 -->
		<FloatButton :is-scrolled="isPageScrolled"></FloatButton>
	</view>
</template>

<script>
import {
	formatPoint,
	formatChildValue,
	formatPrice,
	formatNumber,
} from '@/utils/formatValue'
import HomeAPI from '@/api/system/index.js'
import { callBackFloat } from "@/mixins/floatShow.js";
export default {
	mixins: [callBackFloat],
	name: 'hotSale',
	data() {
		return {
			formatPoint,
			formatChildValue,
			formatPrice,
			formatNumber,
			currentTab: 'hot', // 当前选中的标签，hot为疯抢榜，new为新品榜
			scrollTop: '',//滚动距离
			isSticky: false,
			goodsList: [],
			goodsHeader: [], // 热销榜-头-列表
			moreGoodsList: [], // 更多推荐
			queryParams: {
				tags: 2048, // 热销榜-头
				nameKeyword: '',
				page: 1,
				pageSize: 10
			},
			// 热榜头部产品
			firstGood: {},
			secondGood: {},
			thirdGood: {},
		}
	},
	onPageScroll: function (e) {
		this.floatFunc(e);
		this.scrollTop = e.scrollTop
		if (this.scrollTop > 320) {
			this.isSticky = true
		} else {
			this.isSticky = false
		}
	},
	onShow() {
		this.getGoodsHeader();
		this.getGoodsList();
	},
	computed: {},
	beforeDestroy() {
	},
	methods: {
		goToDetail(item) {
			setTimeout(() => {
				// 记录来源页面
				localStorage.setItem('fromPage', this.$page.route);
				this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
			});
		},
		// 排行榜
		getGoodsHeader() {
			this.queryParams.tags = 2048;
			HomeAPI.getGoodList(this.queryParams).then(res => {
				console.log(res, 'res33');
				if (res.data?.items && res.data?.items.length) {
					this.goodsHeader = res.data.items;
					if (this.goodsHeader && this.goodsHeader.length) {
						this.firstGood = this.goodsHeader[0] ? this.goodsHeader[0] : {};
						this.secondGood = this.goodsHeader[1] ? this.goodsHeader[1] : {};
						this.thirdGood = this.goodsHeader[2] ? this.goodsHeader[2] : {};
					}
				}
				console.log(this.goodsHeader, 'goodsHeader');
			})
		},
		// 返回对应的标签
		returnRankIcon(index) {
			let icon = '';
			switch (index) {
				case 0:
					icon = '/static/images/tags/rank1.png';
					break
				case 1:
					icon = '/static/images/tags/rank2.png';
					break
				case 2:
					icon = '/static/images/tags/rank3.png';
					break
				case 3:
					icon = '/static/images/tags/rank4.png';
					break
				case 4:
					icon = '/static/images/tags/rank5.png';
					break
				case 5:
					icon = '/static/images/tags/rank6.png';
					break
				default:
					icon = '';
					break;
			}
			return icon;
		},
		// 切换标签
		switchTab(tab) {
			this.currentTab = tab;
			if (tab === 'hot') {
				this.queryParams.tags = 4096;
			} else {
				this.queryParams.tags = 8192;
			}
			this.getGoodsList();
		},
		// 商品列表
		getGoodsList() {
			if (this.currentTab === 'hot') { // 初次获取疯抢榜列表
				this.queryParams.tags = 4096;
			} else {
				this.queryParams.tags = 8192;
			}
			HomeAPI.getGoodList(this.queryParams).then(res => {
				console.log(res, 'res33');
				if (res.data?.items && res.data?.items.length) {
					let list = res.data.items.map((item,index) => {
						return {
							...item,
							directlyList: index === 0 ? [{
								title: '张**1分钟前购买了'
							}, {
								title: '徐**3分钟前购买了'
							}, {
								title: '李**6分钟前购买了'
							}, {
								title: '倪**10分钟前购买了'
							}] : index === 1 ? [{
								title: '赵**1分钟前购买了'
							}, {
								title: '钱**3分钟前购买了'
							}, {
								title: '徐**6分钟前购买了'
							}, {
								title: '李**10分钟前购买了'
							}] : index === 2 ? [{
								title: '郑**1分钟前购买了'
							}, {
								title: '李**3分钟前购买了'
							}, {
								title: '周**6分钟前购买了'
							}, {
								title: '张**10分钟前购买了'
							}] : [{
								title: '王**1分钟前购买了'
							}, {
								title: '孙**3分钟前购买了'
							}, {
								title: '张**6分钟前购买了'
							}, {
								title: '李**10分钟前购买了'
							}]
						}
					});
					this.moreGoodsList = list;
					if (this.currentTab === 'hot') {
						this.goodsList = list && list.length > 4 ? list.splice(0, 4) : list;
						
					} else {
						this.goodsList = list && list.length > 6 ? list.splice(0, 6) : list;
					}
				}
			})
		},
	}
}
</script>

<style lang="scss" scoped>
.hotSale-container {
	background: #FFF0E7;
	padding-bottom: 210rpx;

	// padding-top: 110rpx;
	/* 顶部 banner 样式 */
	.top-banner {
		width: 100%;
		height: 621rpx;
		background-image: url('/static/images/hot_headerBg.png');
		background-size: 100% 100%;
		background-repeat: no-repeat;
		color: #fff;
		box-sizing: border-box;
		padding: 10px;
		position: relative;

		.title {
			font-size: 33rpx;
			color: #fff;
			font-weight: bold;
			margin-bottom: 20rpx;
			display: block;
			position: absolute;
			top: 180rpx;

			text.num {
				color: #FFFB94;
				margin: 0 5px;
			}
		}
	}

	// 固定头部的样式
	.top-banner1 {
		width: 100%;
		height: 307rpx;
		background-image: url('/static/images/hot_headerBg1.png');
		background-size: 100% 100%;
		background-repeat: no-repeat;
		position: relative;

		.marginTop {
			position: absolute;
			left: 50%;
			top: 90px;
			transform: translateX(-50%);
		}
	}

	.fixed-header {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		z-index: 999;
	}

	/* 排行榜名次区域 */
	.ranking-box {
		width: 100%;
		display: flex;
		justify-content: space-around;
		// padding: 0 20rpx;
		position: absolute;
		bottom: 24px;

		/* 向上偏移，与顶部banner衔接 */
		.ranking-item {
			width: 180rpx;
			height: 250rpx;
			background: linear-gradient(0deg, #FFF1D2 0%, #FFF7E7 69%);
			border-radius: 20rpx;
			text-align: center;
			padding: 0 6rpx;

			// position: absolute;
			// bottom: 35px;
			// left: 300px;
			.item-bg {
				width: 160rpx;
				height: 152rpx;
				background: #FCA99A;
				margin-top: 11rpx;
				border-radius: 10rpx;

				image {
					width: 100%;
					height: 100%;
					border-radius: 10rpx;
				}
			}

			/* 通过order控制排序，第1名排中间 */

			.item-name {
				width: 100%;
				display: block;
				font-weight: bold;
				font-size: 26rpx;
				color: #000000;
				margin-top: 6px;
				overflow: hidden;
				white-space: nowrap;
				text-overflow: ellipsis;
			}

			.item-rank {
				font-weight: bolder;
				font-size: 24rpx;
				color: #FD2627;
			}
		}

		.ranking-item:nth-child(1) {
			margin-right: 100px;
		}

		.ranking-item:nth-child(2) {
			position: absolute;
			bottom: 13px;
		}

		.ranking-item:nth-child(3) {
			// margin-left: 100px;
		}

	}

	/* 标签切换栏 */
	.tab-bar {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 141rpx;

		.tab-item {
			width: 193rpx;
			height: 68rpx;
			line-height: 68rpx;
			background: #fff;
			color: #FF4243;
			border-radius: 34rpx;
			text-align: center;
			font-weight: bold;
		}

		.tab-item:nth-child(1) {
			margin-right: 23rpx;
		}

		.tab-item.active {
			background: #ff4b4b;
			color: #fff;
		}
	}

	/* 商品列表 */
	.goods-list {
		padding: 0 20rpx;

		.goods-item {
			display: flex;
			padding: 20rpx;
			background: #fff;
			border-radius: 30rpx;
			margin-bottom: 20rpx;
			position: relative;
		}

		.goods-img {
			width: 200rpx;
			height: 200rpx;
			background: #ccc;
			border-radius: 20rpx;
			margin-right: 20rpx;
		}

		.goods-info {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: space-around;

			.goods-title {
				font-weight: bold;
				font-size: 28rpx;
				color: #000000;
			}

			.goods-sold {
				font-size: 27rpx;
				color: #B6ADAB;
				margin-bottom: 6rpx;
			}

			.goods-user {
				width: 280rpx;
				height: 50rpx;
				border-radius: 26rpx;
				background: #FFF0E7;
				font-size: 26rpx;
				color: #666;
				margin-bottom: 10rpx;

				.user-info {
					height: 50rpx;
					padding: 0 15rpx;

					.title {
						font-size: 28rpx;
						color: #333333;
						margin-left: 11rpx;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}

			}

			.goods-price {
				display: flex;
				align-items: center;
				justify-content: space-between;
			}

			.point {
				font-weight: 500;
				font-size: 35rpx;
				color: #FF2425;
				font-weight: bold;
			}

			.rmb {
				font-size: 22rpx;
				color: #B6ADAB;
				line-height: 38rpx;
				text-decoration: line-through;
			}
		}

		.ranking-icon {
			position: absolute;
			left: 1px;
			top: 1px;
			width: 60rpx;
			height: 77rpx;
		}
	}

	// 更多上榜商品
	.moreGoods {
		padding: 20rpx;
	}
}
</style>