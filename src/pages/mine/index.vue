<template>
  <view class="mine-container"">
    <!--顶部个人信息栏-->
    <view class=" header_section">
    <view class="flex align-center">
      <view class="u_avatar flex align-center justify-center">
        <image src="/static/images/avatar.png" class="avatar" mode="widthFix">
        </image>
      </view>
      <view class="user-info">
        <view class="u_title">
          账号ID：{{ name_ID }}
        </view>
        <view class="phone">
          <text v-if="phone">{{ phone }}</text>
          <image v-else src="/static/images/bindPhone.png" @click="showDialog"></image>
        </view>
      </view>
    </view>
  </view>
  <!-- 积分栏 -->
  <view class="content_section">
    <view class="menu-list flex align-center justify-around">
      <view class="list-item">
        <text class="num">{{ userPoint }}</text>
        <view class="desc">积分</view>
      </view>
      <view class="list-line"></view>
      <view class="list-item">
        <text class="num">{{ surMoney }}</text>
        <view class="desc">预估抵扣</view>
      </view>
      <view class="list-line"></view>
      <view class="list-item exchanged" @click="goToOrderPage(5)">
        <text class="num">点击兑换</text>
        <view class="exchanged_box">
          <Swiper :isVertical="true" height="50rpx">
            <swiper-item class="exchangedInfo flex align-center" v-for="(item, index) in directlyList" :key="index">
              <view class="title">{{ item.title }}</view>
            </swiper-item>
          </Swiper>
        </view>
      </view>
    </view>
    <view class="notice">
      <view class="label">提醒</view>
      <u-notice-bar :text="noticeText" bgColor="#F2F2F2" icon="" color="#444444">
      </u-notice-bar>
    </view>
  </view>
  <!-- 订单中心栏 -->
  <view class="content_section order_box">
    <view class="order-title flex justify-between">
      <text>订单中心</text>
      <view class="right-text flex align-center" @click="goToOrderPage(0, '全部')">
        <text>全部订单</text>
        <u-icon size="12" color="#999999" name="arrow-right"></u-icon>
      </view>
    </view>
    <view class="flex justify-around">
      <view class="order-item flex flex-direction align-center" @click="goToOrderPage(0, '待支付')">
        <image src="/static/images/mine/noPay.png" class="avatar" mode="widthFix">
        </image>
        <view class="label">待付款</view>
      </view>
      <view class="order-item flex flex-direction align-center" @click="goToOrderPage(0, '待发货')">
        <image src="/static/images/mine/noShip.png" class="avatar" mode="widthFix">
        </image>
        <view class="label">待发货</view>
      </view>
      <view class="order-item flex flex-direction align-center" @click="goToOrderPage(0, '待收货')">
        <image src="/static/images/mine/noReceipt.png" class="avatar" mode="widthFix">
        </image>
        <view class="label">待收货</view>
      </view>
      <view class="order-item flex flex-direction align-center" @click="goToOrderPage(0, '退款/售后')">
        <image src="/static/images/mine/service.png" class="avatar" mode="widthFix">
        </image>
        <view class="label">售后/退款</view>
      </view>
    </view>
  </view>
  <!-- 功能栏 -->
  <view class="content_section order_box">
    <view class="flex justify-around">
      <view class="order-item marg0 flex flex-direction align-center" @click="goToOrderPage(1)">
        <image class="imgIcon" src="/static/images/mine/dizhi.png" mode="widthFix">
        </image>
        <view class="label">收货地址</view>
      </view>
      <view class="order-item marg0 flex flex-direction align-center" @click="goToOrderPage(6)">
        <image class="imgIcon" src="/static/images/mine/kefu.png" mode="widthFix">
        </image>
        <view class="label">联系客服</view>
      </view>
      <view class="order-item marg0 flex flex-direction align-center" @click="goToOrderPage(3)">
        <image class="imgIcon" src="/static/images/mine/tousu.png" mode="widthFix">
        </image>
        <view class="label">平台投诉</view>
      </view>
      <view class="order-item marg0 flex flex-direction align-center" @click="goToOrderPage(4)">
        <image class="imgIcon" src="/static/images/mine/yinsi.png" mode="widthFix">
        </image>
        <view class="label">隐私协议</view>
      </view>
    </view>
  </view>
  <!-- 猜你喜欢 -->
  <GuessList title="您可能也喜欢" :indexList="indexList" @goToDetail="goToDetail"></GuessList>

  <!-- 绑定手机号 -->
  <BindsPhone :show="show" @close="close" @submit="handleConfirm"></BindsPhone>
  <FloatButton :is-scrolled="isPageScrolled"></FloatButton>
  </view>
</template>

<script>
import {
  checkMobile
} from '@/utils/formatValue'
import storage from '@/utils/storage'
import loginAPI from '@/api/login';
import { getToken } from '@/utils/auth'
import { removeToken } from '@/utils/auth'
import HomeAPI from '@/api/system/index.js'
import UserAPI from '@/api/system/user.js'
import store from '@/store';
import { callBackFloat } from "@/mixins/floatShow.js";
export default {
  mixins: [callBackFloat],
  data() {
    return {
      form: {
        code: '',
        phone: ''
      },
      // timer: null,
      // codeText: "获取验证码",
      // codeCountDown: 60,
      // canSend: true,
      isToken: getToken(),
      show: false,
      phoneNum: '',
      phone: storage.get('user_phone') || 0,
      queryParams: {
        tags: 32768,
        nameKeyword: '',
        page: 1,
        pageSize: 10
      },
      userPoint: storage.get('user_point'),
      directlyList: [{
        title: '挂脖耳机'
      }, {
        title: '按摩仪'
      }, {
        title: '洗洁精'
      }, {
        title: '中秋礼盒'
      }],
      indexList: [],
    }
  },
  computed: {
    name_ID() {
      let id = storage.get('user_id');
      return id && id.length ? id.slice(0, 15) : '758526';
    },
    noticeText() {
      return `您的${storage.get('user_point')}积分即将过期，避免失效请及时使用`;
    },
    surMoney() {
      return (this.userPoint / 100).toFixed(0);
    },
  },
  onPageScroll: function (e) {
    console.log('e');

    this.floatFunc(e);
  },
  onShow() {
    // 获取积分
    store.dispatch('getUserPoint');
    this.queryParams.tags = 32768;
    this.getGoodsList();
  },
  methods: {
    goToDetail(item) {
      // 记录来源页面
      localStorage.setItem('fromPage', this.$page.route);
      this.$tab.navigateTo(`/pages/details/index?id=${item.goodsId}`)
    },
    getGoodsList() {
      // this.queryParams.tags = 0;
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
    handleBuilding() {
      this.$modal.showToast('模块建设中~')
    },
    goToOrderPage(value, type) {
      console.log(type, 'type');
      switch (value) {
        case 0:
          // 延迟添加历史记录（确保页面跳转完成）
          // uni.setStorageSync('fromMine','mine');
          uni.setStorageSync('orderType', type);
          this.$tab.switchTab(`/pages/order/index?type=${type}`)
          
          break
        case 1:
          this.$tab.navigateTo('/pages/addrList/index')
          break
        case 3:
          this.$tab.navigateTo(`/pages/complaint/index`)
          break
        case 4:
          this.$tab.navigateTo(`/pages/privacy/index`)
          break
        case 5:
          this.$tab.switchTab(`/pages/point/index`)
          break
        case 6:
          uni.navigateTo({
            url: '/pages/ContactPage/index'
          })
          break
      }
    },
    // 唤起绑定手机号弹框
    showDialog() {
      this.show = true;
    },
    close() {
      this.show = false;
    },
    // 确认
    handleConfirm(obj) {
      loginAPI.bindPhone({
        phoneNumber: obj.phone,
        verificationCode: obj.code
      }).then(res => {
        console.log(res, 'res111');
        this.$modal.showToast(res.message);
        if (res.code == 200 && res.data) {
          this.$modal.showToast({ title: '绑定成功', icon: 'none' });
          this.show = false;
          store.commit('SET_PHONE', obj.phone)
          this.phone = obj.phone;
        }
      }).catch(err => {
        console.log(err, 'err222');
        this.phone = obj.phone;
        
      })
    },
  }
}
</script>

<style lang="scss" scoped>
page {
  background-color: #f5f6f7;
}


.mine-container {
  width: 100%;
  height: 100%;
  padding: 20rpx;

  .header_section {
    padding: 32rpx;
    color: #333;

    .u_avatar {
      width: 110rpx;
      height: 110rpx;
      background: #F8F8F8;
      border-radius: 50%;
      border: 4px solid #FFFFFF;

      .avatar {
        width: 54rpx;
        height: 62rpx;
        border-radius: 50%;
      }
    }


    .user-info {
      margin-left: 15px;
      font-size: 30rpx;
      color: #333333;

      .u_title {}

      .phone {
        font-size: 28rpx;
        margin-top: 10rpx;

        image {
          width: 150rpx;
          height: 36rpx;
        }

      }
    }
  }

  // 积分栏
  .content_section {
    position: relative;
    background-color: #fff;
    box-sizing: border-box;
    border-radius: 20rpx;
    padding: 22rpx;

    .menu-list {
      margin-top: -10rpx;

      .list-line {
        width: 2rpx;
        height: 40rpx;
        border: 1px solid #CFCFCF;
        opacity: 0.5;
        margin-top: -50rpx;
      }

      .list-item {
        position: relative;

        box-sizing: border-box;
        background-color: #fff;
        color: #333;
        // padding: 24rpx 30rpx;

        // border-radius: 20rpx;
        .num {
          font-weight: bolder;
          font-size: 41rpx;
          color: #FF4143;
        }

        .desc {
          text-align: center;
          font-weight: 400;
          font-size: 28rpx;
          color: #444444;
          margin-top: 10rpx;
        }

        .exchanged_box {
          width: 100%;

          // height: 100%;
          .exchangedInfo {
            padding: 0 26rpx;

            .title {
              font-size: 28rpx;
              color: #444444;
            }
          }
        }
      }

      .exchanged {
        margin-top: 8rpx;
      }
    }

    .notice {
      width: 100%;
      height: 54rpx;
      background: #F2F2F2;
      border-radius: 27rpx;
      position: relative;
      margin-top: 23rpx;

      .label {
        width: 66rpx;
        height: 54rpx;
        line-height: 54rpx;
        background: #F2F2F2;
        position: absolute;
        left: 21rpx;
        // top: 10rpx;
        font-weight: bold;
        font-size: 26rpx;
        color: #FF4143;
        z-index: 9999;
      }

      .u-notice-bar {
        height: 54rpx;
        line-height: 25rpx;
        border-radius: 27rpx;
      }
    }
  }

  // 订单积分栏
  .order_box {
    margin-top: 20rpx;

    .order-img {
      width: 50rpx;
      height: 24rpx;
    }

    .order-title {
      font-weight: bold;
      font-size: 30rpx;
      color: #333333;

      text {
        font-weight: 600;
        font-size: 28rpx;
        color: #333333;
      }

      .right-text {
        font-size: 24rpx;
        color: #999999;

        text {
          font-size: 24rpx;
          color: #999999;
        }
      }
    }

    .order-item {
      font-size: 28rpx;
      color: #444444;
      margin-top: 40rpx;
      padding: 8rpx 0;

      image {
        width: 41rpx;
        height: 38rpx;
        margin-bottom: 25rpx;
      }

      .imgIcon {
        width: 68rpx;
        height: 68rpx;
      }
    }

    .marg0 {
      margin-top: 0;
      padding: 15rpx 0;
    }
  }




}
</style>
