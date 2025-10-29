<template>
    <view class="nodata-box">
        <image src="/static/images/nodata.png" class="nodata-img"></image>
        <view class="nodata-tip">暂无数据</view>
    </view>
</template>

<script>
export default {
    data() {
        return {
        }
    },
    computed: {
    },
    props: {

    },
    onLoad() {
    },
    methods: {
    }
}
</script>

<style lang="scss" scoped>
.nodata-box {
    width: 100%;
    text-align: center;
    margin-top: 167rpx;
    .nodata-img {
        width: 363rpx;
        height: 293rpx;
    }
    .nodata-tip {
        text-align: center;
        margin-top: 33rpx;
        font-size: 33rpx;
        color: #929292;
    }
}
</style>