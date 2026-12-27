/* 共好小團契網站設定
 * 新增讀經筆記：在 notes 陣列加一筆 { title, subtitle, url, date }，
 * date 可留空字串；清單會依陣列順序顯示。
 */
window.SITE_CONFIG = {
  siteTitle: "共好小團契",
  tabTitle: "共好小團契｜讀經筆記",
  description: "共好小團契的讀經筆記與分享。",

  verse: {
    text: "但願使人有盼望的神，因信將諸般的喜樂、平安充滿你們的心，使你們藉着聖靈的能力大有盼望！",
    ref: "羅馬書 15:13",
    url: "https://www.biblegateway.com/passage/?search=Romans%2015%3A13&version=CUVMPT"
  },

  podcast: {
    title: "老山羊的讀經筆記",
    url: "https://open.firstory.fm/user/oldgoat/platforms"
  },

  notesHeading: "讀經筆記",

  notes: [
{  title: "詩篇23篇與主禱文",  subtitle: "在牧者的同在中安然信靠，向天父祈求今天的餅",  url: "psalm-23-lords-prayer/",},    
{  title: "歸到他列祖那裡",  subtitle: "從亞伯拉罕的安葬到耶穌所教導的復活",  url: "gathered-to-his-people/",},    
{  title: "亞伯拉罕與以撒的安葬",  subtitle: "從麥比拉洞的兩場葬禮，到基督裡的復活盼望",  url: "abraham-isaac-burial/",},    
{  title: "雅各三次與神相遇",  subtitle: "伯特利的願、雅博的懇求、別是巴的回應",  url: "jacob-three-encounters/",},    
{  title: "大衛凱旋之歌",  subtitle: "撒母耳記下22章，對讀詩篇18篇",  url: "david-victory-song/",},    
{  title: "猶太律法、希臘哲學與耶穌的批評",  subtitle: "熟悉經文的人，怎樣不讓最需要幫助的人付代價",  url: "law-philosophy-jesus/",},
{  title: "大衛的禱告與「我的神」",  subtitle: "在患難、悔罪與順服中，向立約的神說：你是我的神",  url: "david-my-god/",},
{  title: "雅各在伯特利的許願",  subtitle: "神先應許，人後回應——從石枕之夜讀到一生的牧養",  url: "jacob-vow-bethel/",},
{  title: "聖經中的家庭失序：從挪亞到大衛",  subtitle: "破碎的家，在神的恩典中被尋找、管教與更新",  url: "broken-families-bible/",},
{  title: "看顧人的神：創世記第16章",  subtitle: "當人急著替神成就應許，神仍在曠野看見受苦的人",  url: "genesis-16-el-roi/",},
{  title: "巴別塔事件研究報告",  subtitle: "從為自己求名，到萬民在羔羊面前同敬拜",  url: "tower-of-babel/",},
{  title: "如果苦難沒有離開",  subtitle: "神的同在、主權，與在基督裡的永恆盼望",  url: "when-suffering-stays/",},
{  title: "聖經中的鳥類",  subtitle: "從空中的飛鳥，認識創造、看顧與救贖的神",  url: "birds-of-the-bible/",},    
{  title: "聖經中的寡婦與妓女",  subtitle: "聖經真理、神學脈絡與歷史處境",  url: "widows-and-harlots/",},    
{  title: "從聖經真理閱讀《啟示錄》",  subtitle: "三個角度、神學意義與牧養應用",  url: "reading-revelation/",},
{  title: "聖經中的字母詩",  subtitle: "從希伯來詩行讀到基督的教導",  url: "biblical-acrostics/",},    
{  title: "神與人同住",  subtitle: "帳幕、承受與心的歸轉",  url: "god-dwells-with-us/",},    
{  title: "寶石的聖經啟示",  subtitle: "從伊甸園到新耶路撒冷",  url: "bible-gemstones/",},    
{  title: "才德的婦人",  subtitle: "敬畏耶和華的智慧生活，與台語歌《祖母的話》對讀",  url: "woman-of-valor/",},    
{  title: "帝王家的權與謀",  subtitle: "人的計謀，與神的護理",  url: "royal-house-intrigue/",},    
{  title: "聖經中的赤裸、坦誠、羞恥與白衣",  subtitle: "從羞恥與遮掩，到在基督裡領受義袍白衣",  url: "nakedness-shame-white-robe/",},    
{  title: "傳道書中的人生提點",  subtitle: "在有限的日光之下，忠實工作、愛人、行善與感恩",  url: "ecclesiastes-life-lessons/",},    
{  title: "亞當的否認與大衛的認罪",  subtitle: "面對罪的兩條道路：隱藏推卸，或認罪回轉",  url: "adam-david-repentance/",},
{  title: "箴言中的人生智慧",  subtitle: "",  url: "proverbs-life-wisdom/",},    
{  title: "從赤身到白衣：從眼睛明亮到真正看見",   subtitle: " ",   url: "naked-to-white-robe/", },    
{  title: "從創世記到啟示錄",  subtitle: "以約翰福音第一章總覽聖經的救贖主線",  url: "genesis-to-revelation/",},
{  title: "《路加福音》：路加的田野調查與聖經真理核實",  subtitle: "從目擊見證到信仰確據——分辨聖經明說、合理推論與學術假說",  url: "luke-eyewitness-inquiry/",},
{  title: "約翰與保羅對福音與信仰的詮釋",  subtitle: "聖經真理核實與系統神學整合",  url: "john-paul-gospel/",},
{  title: "《約翰一書》5:8：聖靈、水與血的見證",  subtitle: "三重見證，一致指向耶穌基督",  url: "spirit-water-blood/",},
{  title: "《約翰一書》三章 6 與 9 節「不犯罪」之解經",  subtitle: "不是今生無罪完全，而是不再以罪為生活常態",  url: "abiding-not-sinning/",},
{  title: "被看見，仍被愛",  subtitle: "神不要我們假裝完美，神要我們真實",  url: "beyond-the-mask/",},    
{  title: "卸下憂慮與信心的實踐",  subtitle: "在謙卑交託中經歷神的顧念、平安與喜樂",  url: "cast-your-cares/",},
{  title: "在耶和華面前靜默無聲",  subtitle: "西番雅書1:7與撒迦利亞書2:13：在神面前的敬畏、等候與盼望",  url: "silent-before-the-lord/",},
{  title: "屬靈成長、忠心服事與屬靈爭戰",  subtitle: "以基督信仰真理擴充、經文核實與生活實踐",  url: "spiritual-growth-armor/",},
{  title: "四位使徒的同心福音",  subtitle: "彼得、雅各、約翰與保羅的神學對照與整合",  url: "four-apostles-one-gospel/",},
{  title: "舊約先知書預言查經",  subtitle: "從先知書看基督與救贖歷史",  url: "prophets-and-christ/",},
{  title: "用看的禱告",  subtitle: "從守望、定睛基督，到愛中行動與安息",  url: '/fellowship/prayer-of-seeing/index.html',},
{  title: "神所愛的，祂必管教",  subtitle: "管教不是被棄絕的記號，而是蒙愛、被收納的記號",  url: "https://www.gungho.idv.tw/fellowship/discipline-of-love/",},
{  title: "禱告與心意更新",   subtitle: "從經文看禱告、交託與醫治",  url: "https://www.gungho.idv.tw/fellowship/prayer-and-healing/",},
{  title: "聖經五位屬靈領袖的臨終禱告、祝福與遺囑",  subtitle: "從應許到成全",  url: "https://www.gungho.idv.tw/fellowship/five-leaders-last-words/",},
{  title: "從一人入罪到從一人救贖",  subtitle: "亞當與基督的神學脈絡",  url: "https://www.gungho.idv.tw/fellowship/adam-and-christ/",},
{  "title": "葡萄樹與無花果樹",  "subtitle": "聖經所描繪的和平，不只是戰爭止息，更是神以公義治理，使人能安居、免於恐懼，並與鄰舍共享平安。",   url: "https://www.gungho.idv.tw/fellowship/vine-and-fig/",},
{  title: "四活物：在寶座前學習敬拜",  subtitle: "以西結書與啟示錄讀經心得",  url: "https://www.gungho.idv.tw/fellowship/four-living-creatures/",},    
{  "title": "聖經中的苦難與神的教導",  "subtitle": "不急著解釋，先學會同在：從約伯、生來瞎眼的人，到十字架與新天新地",  url: "https://www.gungho.idv.tw/fellowship/suffer-teach/",  date: ""},
  {  "title": "起初，神創造天地",  "subtitle": "從經文、希伯來文與古代近東背景讀創世記第一章，並在基督裡看創造與新造",  url: "https://www.gungho.idv.tw/fellowship/genesis1/",  date: ""},
    {  title: "從伊甸園到新耶路撒冷",  subtitle: "從失落的同在，到在基督裡成全的永恆盼望",  url: "https://www.gungho.idv.tw/fellowship/eden-new-jerusalem/",  date: ""},
   {      title: "在陰暗歷史中辨識信仰",      subtitle: "撒母耳記下第四章",      url: "https://www.gungho.idv.tw/fellowship/2samuel-4/",      date: ""    },
    {      title: "在苦難與憐憫中認識神",      subtitle: "約拿書與約伯記",      url: "https://www.gungho.idv.tw/fellowship/job-jonah/",      date: ""    },
    {      title: "以色列歷史上最不名譽的事件",      subtitle: "撒母耳記下 11 章：大衛、拔示巴與烏利亞",      url: "https://www.gungho.idv.tw/fellowship/2samuel-11/",      date: ""    },
    {      title: "來學與往教",      subtitle: "從亞伯拉罕、雅各，到基督與初代教會",      url: "https://www.gungho.idv.tw/fellowship/GST/",      date: ""    },
    {     title: "羅馬書與加拉太書的因信稱義",      subtitle: "以和合本經文理解基督的救恩與信徒的新生命",      url: "https://www.gungho.idv.tw/fellowship/justification/",      date: ""    }
  ]
};
