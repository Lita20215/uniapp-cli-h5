<template>
    <!-- 绑定手机号 -->
    <u-popup :show="showFlag" :round="15" mode="center">
        <view class="popup_box">
            <view class="popup_title_box flex align-center justify-between">
                <view class="title_box flex align-center justify-center">
                    绑定手机号
                </view>
                <view class="closeIcon">
                    <u-icon size="15" color="#333333" name="close" @click="close"></u-icon>
                </view>
            </view>
            <view class="form_box">
                <u-form :mode="form" ref="form">
                    <u-form-item label="" prop="phone" borderBottom ref="phone">
                        <u--input v-model="form.phone" border="none" placeholder="请输入手机号"></u--input>
                    </u-form-item>
                    <u-form-item label="" prop="code" borderBottom ref="code">
                        <u--input v-model="form.code" border="none" placeholder="请输入验证码"></u--input>
                        <text class="righttext" slot="right" @click="getCode">{{ codeText }}</text>
                    </u-form-item>
                </u-form>
            </view>
            <view class="popup_btn flex justify-around">
                <view class="btns cancel_btn" @click="close">
                    取消
                </view>
                <view class="btns" @click="handleConfirm">
                    确定
                </view>
            </view>
        </view>
    </u-popup>
</template>
<script>
import {
  checkMobile
} from '@/utils/formatValue'
import loginAPI from '@/api/login';
export default {
    data() {
        return {
            showFlag: false,
            timer: null,
            codeText: "获取验证码",
            codeCountDown: 60,
            canSend: true,
            form: {
                code: '',
                phone: ''
            },
        }
    },
    watch: {
        show(value) {
            this.showFlag = value;
            this.form = {
                code: '',
                phone: ''
            }
        },
    },
    computed: {
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
    },

    methods: {
        close() {
            this.$emit('close');
        },
        showMoreTag() {
            this.$emit('showMoreTag');
        },
        // 确认
        handleConfirm() {
            if (!checkMobile(this.form.phone)) {
                this.$modal.showToast("请输入正确的手机号");
                return;
            }
            if (!this.form.code) {
                this.$modal.showToast("请输入验证码");
                return;
            }
            this.$emit('submit',this.form)
            
        },
        // 获取验证码
        getCode() {
            if (this.canSendtion) return;
            if (!checkMobile(this.form.phone)) {
                this.$modal.showToast("请输入正确的手机号");
                return;
            }
            loginAPI.sendVerifict({ 'phoneNumber': this.form.phone }).then(res => {
                console.log(res, 'res000');
                this.verifyTimer();
                this.$modal.showToast("验证码发送成功，请注意查收");
            }).catch(error => {
                this.$modal.showToast("请重新发送验证码");
            })
        },
        //验证码倒计时
        verifyTimer() {
            clearInterval(this.timer);
            this.codeCountDown = 60;
            this.codeText = this.codeCountDown + "s";
            this.canSend = false;
            this.timer = setInterval(() => {
                this.codeCountDown--;
                if (this.codeCountDown < 0) {
                    this.canSend = true;
                    clearInterval(this.timer);
                    this.codeText = "获取验证码";
                    this.codeCountDown = 60;
                    return;
                }
                this.codeText = this.codeCountDown + "秒";
            }, 1000);
        },

    }
}
</script>

<style lang="scss" scoped>
// 唤起手机弹框样式
.popup_box {
    width: 100%;
    z-index: 999; // 确保在其他内容之上
    box-sizing: border-box;
    padding: 27rpx 30rpx;
    border-radius: 30rpx;

    .line {
      width: 110%;
      height: 14rpx;
      margin-left: -30rpx;
      background: #F4F4F4;
    }

    .popup_title_box {
      width: 624rpx;
      font-weight: bold;
      font-size: 30rpx;
      margin-bottom: 38rpx;
      color: #0A0A0A;

      .title_box {
        width: 100%;
        font-weight: 500;
        font-size: 36rpx;
        color: #333333;
      }
    }

    .form_box {
      .righttext {
        font-size: 28rpx;
        color: #006FFF;
      }
    }

    .popup_btn {
      margin-top: 83rpx;
      .btns {
        width: 252rpx;
        height: 86rpx;
        line-height: 86rpx;
        color: #fff;
        border-radius: 40rpx;
        text-align: center;
        background-image: linear-gradient(45deg, #fd9404, #ff0000);
      }

      .cancel_btn {
        color: #333;
        background: #f5f5f5;
      }
    }
  }
</style>