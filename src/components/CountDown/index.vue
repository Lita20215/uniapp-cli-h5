<template>
    <view class="count_down">
        <text :style="{'color':color}">{{ `${countdown.hh.toString().padStart(2, '0')}:${countdown.mm.toString().padStart(2,
            '0')}:${countdown.ss.toString().padStart(2, '0')}:${countdown.ms.toString().padStart(2,
                '0')}` }}</text>
    </view>
</template>
<script>

export default {
    data() {
        return {
            countdown: {
                hh: 0,
                mm: 0,
                ss: 30, // 假设初始是30秒
                ms: 0 // 毫秒：0-99
            },
            timer: null,
        }
    },
    props: {
        count: {
            type: Number,
            default: 36000
        },
        color: {
            type: String,
            default: '#333333'
        },
    },
    mounted() {
        console.log(this.props,'props');

        this.initCountdown(10 * 60 * 60);
    },
    methods: {
        startCountdown() {
            this.timer = setInterval(() => {
                if (this.countdown.ms > 0) {
                    this.countdown.ms--;
                } else {
                    if (this.countdown.ss > 0) {
                        this.countdown.ss--;
                        this.countdown.ms = 99;
                    } else {
                        if (this.countdown.mm > 0) {
                            this.countdown.mm--;
                            this.countdown.ss = 59;
                            this.countdown.ms = 99;
                        } else {
                            if (this.countdown.hh > 0) {
                                this.countdown.hh--;
                                this.countdown.mm = 59;
                                this.countdown.ss = 59;
                                this.countdown.ms = 99;
                            } else {
                                clearInterval(this.timer);
                                console.log('倒计时结束');
                            }
                        }
                    }
                }
            }, 10);
        },
        initCountdown(totalSeconds) {
            this.countdown = {
                hh: Math.floor(totalSeconds / 3600),
                mm: Math.floor((totalSeconds % 3600) / 60),
                ss: totalSeconds % 60,
                ms: 99
            };
            this.startCountdown();
        },
    }
}
</script>
<style lang="scss" scoped>
.count_down {
    font-size: 30rpx;
    color: #222222;
}
</style>