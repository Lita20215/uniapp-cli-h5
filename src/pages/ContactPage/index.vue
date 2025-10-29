<template>
    <view>
        <view class="title-box">
            <Header leftIconColor="#333" @back="handleBack">
                <view class="pageTitle">联系客服</view>
            </Header>
        </view>
        <view class="contact-container flex flex-direction align-center">
            <view class="contact-box">请添加官方企业微信，联系客服退款</view>
            <image src="https://baoys.oss-cn-hangzhou.aliyuncs.com/shopH5/contactUrl.png" @longpress="onLongPressImage"></image>
            <text class="add">长按二维码识别添加</text>
            <view class="contact-text">企业微信号：{{ text }} <text class="line">|</text> <text @click="handleCopy">复制</text>
            </view>
        </view>
        
    </view>
    
</template>
<script>

export default {
    data() {
        return {
            text: '15297371331'
        }
    },
    methods: {
        // 长按调起条码扫描
        onLongPressImage() {
            uni.scanCode({
                scanType: ['qrCode'],
                success: function (res) {
                    console.log('条码类型：' + res.scanType);
                    console.log('条码内容：' + res.result);
                }
            });
        },
        // 复制
        handleCopy(item) {
            uni.setClipboardData({
                data: this.text,
                success: () => {
                    uni.showToast({
                        title: '已复制',
                        icon: 'none'
                    });
                }
            });
        },
        handleBack() {
            uni.navigateBack({
                    delta: 1 // 返回上一页
                })
        },
    }
}
</script>
<style lang="scss" scoped>
.title-box {
        // background-color: #fff;
        padding: 5px 8px;
        .pageTitle {
            text-align: center;
            font-size: 35rpx;
            margin-left: -20rpx;
            color: #313131;
        }
    }
.contact-container {
    text-align: center;
    padding-top: 83rpx;
    
    .contact-box {
        font-weight: bold;
        font-size: 35rpx;
        color: #333333;
    }

    image {
        width: 259rpx;
        height: 259rpx;
        margin-top: 59rpx;
        margin-bottom: 31rpx;
    }

    text.add {
        font-weight: bold;
        font-size: 31rpx;
        color: #444444;
    }

    .contact-text {
        font-size: 31rpx;
        color: #444444;
        margin-top: 89rpx;

        .line {
            padding: 0 3px;
        }
    }
}
</style>