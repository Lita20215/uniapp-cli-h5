<template>
    <view class="good_tags flex justify-between">
        <image src="/static/images/fangxin.png"></image>
        <view class="right_tags">
            <image src="/static/images/tag1.png"></image>
            <image src="/static/images/tag2.png"></image>
            <image src="/static/images/tag3.png"></image>
            <image src="/static/images/tag4.png"></image>
        </view>
        <u-icon size="15" color="#925926" name="arrow-right" @click="showMore"></u-icon>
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

    methods: {
        showMore() {
            this.$emit('showMore')
        }
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.good_tags {
    margin-top: 31rpx;

    image {
        width: 108rpx;
        height: 30rpx;
    }

    .right_tags {
        image {
            // height: 32rpx;
            margin-right: 15rpx;
        }
    }
}
</style>