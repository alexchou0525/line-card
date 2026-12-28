// 名片內容。改按鈕網址改這裡；LIFF_ID 由 LINE 開發者後台取得。
const LIFF_ID = '2013462240-syp1AHfB';
const TIKTOK = ''; // 填了網址，第 4 張才會出現 TikTok 按鈕
function buildCard(base, liffId) {
  const img = (f, r) => ({ type: 'image', url: base + f, size: 'full', aspectRatio: r, aspectMode: 'cover' });
  const btn = (label, uri, bg, color) => ({ type: 'box', layout: 'vertical', backgroundColor: bg, cornerRadius: '10px', paddingAll: '12px', action: { type: 'uri', label, uri },
    contents: [{ type: 'text', text: label, color, align: 'center', weight: 'bold', size: 'md' }] });
  const gold = (l, u) => btn(l, u, '#E3C48A', '#10214A'), blue = (l, u) => btn(l, u, '#22376C', '#FFFFFF');
  const bubble = (imgs, btns, bg) => ({ type: 'bubble', size: 'mega', body: { type: 'box', layout: 'vertical', paddingAll: '0px', backgroundColor: bg,
    contents: [...imgs, { type: 'box', layout: 'vertical', spacing: '8px', paddingAll: '16px', contents: btns }] } });
  const half = n => [img(`c${n}a.jpg`, '4:3'), img(`c${n}b.jpg`, '4:3')];
  const fb = 'https://www.facebook.com/jyunhong.chou';
  return { type: 'flex', altText: '卓鈞鴻-中信房屋林口A9店', contents: { type: 'carousel', contents: [
    bubble(half(1), [btn('分享名片給朋友', 'https://liff.line.me/' + liffId, '#141B36', '#FFFFFF')], '#1F2A50'),
    bubble(half(2), [gold('加鈞鴻 LINE', 'https://line.me/ti/p/~alexchou0525')], '#0B1838'),
    bubble(half(3), [gold('認識鈞鴻', fb)], '#0B1838'),
    bubble([img('c4a.jpg', '1024:689')], [
      gold('0918-389-499', 'tel:0918389499'), blue('Facebook', fb),
      blue('林口富璟團隊粉專', 'https://www.facebook.com/luxlinkrealty'),
      { type: 'box', layout: 'vertical', backgroundColor: '#22376C', cornerRadius: '10px', paddingAll: '10px', spacing: '2px',
        action: { type: 'uri', label: 'Instagram 富璟團隊', uri: 'https://www.instagram.com/luxlink_a9/' }, contents: [
          { type: 'text', text: '林口巷仔內の房產顧問—【富璟團隊】', color: '#FFFFFF', align: 'center', weight: 'bold', size: 'sm', adjustMode: 'shrink-to-fit' },
          { type: 'text', text: 'Instagram @luxlink_a9', color: '#B9C4DE', align: 'center', size: 'xs' }] },
      ...(TIKTOK ? [blue('TikTok 林口超業房仲小卓', TIKTOK)] : []),
      { type: 'text', text: '圓熙不動產股份有限公司', size: 'xxs', color: '#B9C4DE', align: 'center', margin: '12px' },
      { type: 'text', text: '營業員證號（104）登字第294462號', size: 'xxs', color: '#B9C4DE', align: 'center' }], '#0B1838')
  ] } };
}
