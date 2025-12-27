// 全局变量
let selectedRole = null;
let currentBlessing = '';

// 预定义的拜年祝福语（实际项目中应替换为AI API调用）
const predefinedBlessings = {
    family: [
        "🧧 亲爱的家人，新春快乐！愿新的一年里，我们全家幸福安康，团团圆圆，日子越过越红火！🐉",
        "❤️ 家人们，新年好！感谢你们一直以来的陪伴与支持，愿2024年我们都能实现自己的心愿，家庭更加温馨和睦！🎊",
        "🎉 亲爱的爸爸妈妈、爷爷奶奶，春节快乐！祝你们身体健康，笑口常开，每天都像过年一样开心！🍊"
    ],
    friend: [
        "👫 好朋友，新春快乐！愿我们的友谊像老酒一样越陈越香，新的一年里一起加油，实现更多的梦想！🎈",
        "✨ 亲爱的朋友，新年到了！祝你在新的一年里事业有成，爱情甜蜜，所有的愿望都能实现！🎁",
        "🎊 好朋友，春节快乐！感谢有你陪伴的日子，愿2024年我们继续一起疯一起笑，共同成长！🍻"
    ],
    colleague: [
        "👨‍💼 亲爱的同事们，新春快乐！感谢过去一年的并肩作战，愿新的一年里我们继续携手共进，创造更辉煌的成绩！💼",
        "🤝 同事们，新年好！祝大家在新的一年里工作顺利，步步高升，家庭幸福，万事如意！🎯",
        "🎉 各位同事，春节快乐！愿我们的团队越来越强大，每个人都能在工作中找到乐趣和成就感！🚀"
    ],
    boss: [
        "👨‍💼 尊敬的领导，新春快乐！感谢您一直以来的指导和关怀，愿新的一年里公司蒸蒸日上，您的事业更上一层楼！🏆",
        "🌟 领导您好，新年到了！祝您在新的一年里身体健康，万事如意，带领我们创造更多的辉煌！🎊",
        "🧧 尊敬的领导，春节快乐！感谢您的栽培和信任，愿公司在您的带领下蓬勃发展，前程似锦！🔥"
    ],
    teacher: [
        "👩‍🏫 尊敬的老师，新春快乐！感谢您的辛勤教导和无私奉献，愿您在新的一年里身体健康，工作顺利，桃李满天下！🌸",
        "📚 亲爱的老师，新年好！您的教诲如同明灯指引着我前进，祝您在新的一年里一切安好，幸福美满！🍎",
        "🎓 尊敬的老师，春节快乐！感谢您的悉心培养，愿您在新的一年里身体健康，万事如意，继续为教育事业发光发热！🌟"
    ],
    customer: [
        "🤝 尊敬的客户，新春快乐！感谢您一直以来的信任与支持，愿新的一年里我们继续携手合作，共创双赢！💰",
        "🎁 亲爱的客户，新年好！祝您在新的一年里事业兴隆，财源广进，家庭幸福，万事如意！🎊",
        "🧧 尊敬的客户，春节快乐！感谢您选择我们，愿我们的服务能为您带来更多的价值，祝您兔年大吉大利！🐇"
    ]
};

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeRoleSelection();
    initializeGenerateButton();
    initializeCopyButton();
    initializeDownloadButton();
    initializeShareButton();
    generateQRCode();
});

// 初始化角色选择功能
function initializeRoleSelection() {
    const roleCards = document.querySelectorAll('.role-card');
    
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            // 移除其他卡片的选中状态
            roleCards.forEach(c => c.classList.remove('selected'));
            // 添加当前卡片的选中状态
            this.classList.add('selected');
            // 保存选中的角色
            selectedRole = this.dataset.role;
        });
    });
}

// 初始化生成按钮
function initializeGenerateButton() {
    const generateBtn = document.getElementById('generateBtn');
    
    generateBtn.addEventListener('click', function() {
        if (!selectedRole) {
            showToast('请先选择拜年对象！');
            return;
        }
        
        // 显示加载状态
        this.innerHTML = '<span class="loading"></span> 生成中...';
        this.disabled = true;
        
        // 模拟AI生成过程（实际项目中应替换为真实API调用）
        setTimeout(() => {
            generateBlessing();
            // 恢复按钮状态
            this.innerHTML = '✨ 生成拜年信息';
            this.disabled = false;
        }, 1000);
    });
}

// 生成拜年祝福
function generateBlessing() {
    // 从预定义祝福语中随机选择（实际项目中应替换为AI API调用）
    const blessings = predefinedBlessings[selectedRole];
    currentBlessing = blessings[Math.floor(Math.random() * blessings.length)];
    
    // 显示结果
    const blessingText = document.getElementById('blessingText');
    const cardText = document.getElementById('cardText');
    
    blessingText.innerHTML = currentBlessing;
    cardText.innerHTML = currentBlessing;
    
    // 显示结果区域
    const resultSection = document.getElementById('resultSection');
    resultSection.style.display = 'block';
    
    // 滚动到结果区域
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 初始化复制按钮
function initializeCopyButton() {
    const copyBtn = document.getElementById('copyBtn');
    
    copyBtn.addEventListener('click', function() {
        if (!currentBlessing) {
            showToast('请先生成拜年信息！');
            return;
        }
        
        // 复制文本到剪贴板
        navigator.clipboard.writeText(currentBlessing)
            .then(() => {
                showToast('复制成功！');
            })
            .catch(err => {
                showToast('复制失败，请手动复制！');
                console.error('复制失败:', err);
            });
    });
}

// 初始化下载按钮
function initializeDownloadButton() {
    const downloadBtn = document.getElementById('downloadBtn');
    
    downloadBtn.addEventListener('click', function() {
        const cardElement = document.getElementById('blessingCard');
        
        // 使用html2canvas将卡片转换为图片
        html2canvas(cardElement, {
            scale: 2, // 提高图片质量
            useCORS: true, // 允许跨域图片
            backgroundColor: null
        }).then(canvas => {
            // 创建下载链接
            const link = document.createElement('a');
            link.download = `春节拜年信息_${new Date().getTime()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            
            showToast('图片下载成功！');
        }).catch(err => {
            showToast('图片生成失败，请重试！');
            console.error('图片生成失败:', err);
        });
    });
}

// 初始化分享按钮
function initializeShareButton() {
    const shareBtn = document.getElementById('shareBtn');
    
    shareBtn.addEventListener('click', function() {
        const cardElement = document.getElementById('blessingCard');
        
        // 使用html2canvas将卡片转换为图片
        html2canvas(cardElement, {
            scale: 2,
            useCORS: true,
            backgroundColor: null
        }).then(canvas => {
            // 在移动设备上尝试使用Web Share API
            if (navigator.share) {
                // 将canvas转换为Blob
                canvas.toBlob(blob => {
                    const file = new File([blob], '春节拜年信息.png', { type: 'image/png' });
                    navigator.share({
                        title: 'AI生成的春节拜年信息',
                        text: '这是我用AI生成的春节拜年信息，快来试试吧！',
                        files: [file]
                    }).then(() => {
                        showToast('分享成功！');
                    }).catch(err => {
                        // 如果Web Share API不可用或失败，提供替代方案
                        showAlternativeShare(canvas);
                    });
                });
            } else {
                // 如果Web Share API不可用，提供替代方案
                showAlternativeShare(canvas);
            }
        }).catch(err => {
            showToast('分享失败，请重试！');
            console.error('分享失败:', err);
        });
    });
}

// 替代分享方案
function showAlternativeShare(canvas) {
    // 创建临时图片查看器
    const imgUrl = canvas.toDataURL('image/png');
    
    // 在新窗口打开图片
    const newWindow = window.open('', '_blank');
    newWindow.document.write(`
        <html>
            <head><title>春节拜年信息</title></head>
            <body style="margin:0;display:flex;justify-content:center;align-items:center;background:#f0f0f0;">
                <img src="${imgUrl}" style="max-width:90%;max-height:90vh;box-shadow:0 0 20px rgba(0,0,0,0.2);" />
                <p style="position:absolute;bottom:20px;text-align:center;width:100%;color:#666;">请长按图片保存并分享</p>
            </body>
        </html>
    `);
    
    showToast('请长按图片保存并分享！');
}

// 生成网页二维码
function generateQRCode() {
    const qrCodeElement = document.getElementById('qrCode');
    // 实际部署时应替换为真实的网页URL
    const url = window.location.href;
    
    // 清空容器
    qrCodeElement.innerHTML = '';
    
    // 创建canvas元素
    const canvas = document.createElement('canvas');
    qrCodeElement.appendChild(canvas);
    
    QRCode.toCanvas(canvas, url, {
        width: 90,
        margin: 0,
        color: {
            dark: '#d92027',  // 二维码颜色
            light: '#ffffff' // 背景颜色
        }
    }, function(err) {
        if (err) {
            console.error('二维码生成失败:', err);
            qrCodeElement.innerHTML = '<p>二维码生成失败</p>';
        }
    });
}

// 显示提示信息
function showToast(message) {
    // 移除已存在的toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // 创建新的toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 3秒后移除
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 初始化复制按钮（备用函数，确保功能完整）
function initializeCopyButton() {
    const copyBtn = document.getElementById('copyBtn');
    
    copyBtn.addEventListener('click', function() {
        const textToCopy = document.getElementById('blessingText').innerText;
        
        if (!textToCopy.trim()) {
            showToast('请先生成拜年信息！');
            return;
        }
        
        // 使用现代API复制文本
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    showToast('复制成功！');
                })
                .catch(err => {
                    console.error('剪贴板API失败:', err);
                    fallbackCopyTextToClipboard(textToCopy);
                });
        } else {
            // 备用复制方法
            fallbackCopyTextToClipboard(textToCopy);
        }
    });
}

// 备用复制方法
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // 避免滚动到页面底部
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showToast('复制成功！');
        } else {
            showToast('复制失败，请手动复制！');
        }
    } catch (err) {
        showToast('复制失败，请手动复制！');
        console.error('备用复制方法失败:', err);
    }
    
    document.body.removeChild(textArea);
}