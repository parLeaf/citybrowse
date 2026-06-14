# 文件名: analyze_bookstore_comments.py
# 作用: 分析手动收集的大众点评书店评论，提取高频词和痛点
# 需要先安装: pip install jieba wordcloud matplotlib

import jieba
import re
from collections import Counter
from wordcloud import WordCloud
import matplotlib.pyplot as plt

# 1. 读取您手动收集的评论文件
# 假设文件名是 raw_comments.txt，每行是一条评论或一段文字
with open('raw_comments.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# 2. 中文分词
# 移除标点符号和数字（可选）
text_clean = re.sub(r'[0-9a-zA-Z\!\%\[\]\,\.\?？、；：；【】“”‘’_\(\)（）]', '', text)
words = jieba.lcut(text_clean)

# 3. 定义停用词（无意义的词），您可以按需增删
stopwords = {'的', '了', '是', '在', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '也', '很', '去', '来', '这', '那', '说', '看', '到', '吧', '呢', '啊', '哦', '能', '会', '没', '有', '但', '还', '只', '等', '对', '可能', '想', '自己', '我们', '他们', '这个', '那种', '可以', '不过', '真的', '有点'}

# 4. 统计词频 (可以特别关注您研究的“活动”、“信息”、“讲座”等词)
valid_words = [w for w in words if len(w) > 1 and w not in stopwords]
word_counts = Counter(valid_words)

# 打印出现频率最高的前30个词
print("=== 评论中最常出现的关键词（前30） ===")
for word, count in word_counts.most_common(30):
    print(f"{word}: {count}")

# 5. 生成词云图（可选，效果直观）
# 指定一个支持中文的字体文件路径，您电脑上通常是 C:/Windows/Fonts/simhei.ttf
# 如果报错，请先注释掉词云部分，不影响前面结果
try:
    wc = WordCloud(font_path='C:/Windows/Fonts/simhei.ttf', # Mac路径如 '/System/Library/Fonts/PingFang.ttc'
                   width=800, height=600,
                   background_color='white',
                   max_words=100).generate_from_frequencies(word_counts)
    plt.figure(figsize=(10,8))
    plt.imshow(wc, interpolation='bilinear')
    plt.axis('off')
    plt.title('CityBrowse 用户痛点词云图 (基于大众点评评论)', fontsize=15)
    # 保存图片，用于您的作业报告
    plt.savefig('bookstore_comments_wordcloud.png')
    plt.show()
except Exception as e:
    print(f"生成词云图失败（通常因缺少字体文件），不影响文本分析结果。错误: {e}")