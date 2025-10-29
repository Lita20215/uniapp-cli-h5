<template>
    <swiper class="swiper-box" :style="{ 'height': height }" :interval="intervalNum" :height="height"
        :vertical="isVertical" :circular="isCircular" indicator-active-color="rgba(0, 0, 0, .5)" :autoplay="true"
        :indicator-dots="showDot">
        <slot />
    </swiper>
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
        height: {
            type: [String],
            default: '100rpx'
        },
        isCircular: {
            type: [Boolean],
            default: true
        },
        isVertical: {
            type: [Boolean],
            default: false
        },
        showDot: {
            type: [Boolean],
            default: false
        },
        intervalNum: {
            type: [Number],
            default: 5000
        },
    },
    onLoad() {
    },
    methods: {
    }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.swiper-box {
    width: 100%;
    height: 150rpx;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;

}
</style>