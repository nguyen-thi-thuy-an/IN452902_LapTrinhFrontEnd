// Câu 2: viết JavaScript tại đây

const API_URL = 'http://localhost:4000';

// Hàm có sẵn: đổi giờ UTC sang giờ Việt Nam, vd "08:00 12/09/2026"
const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit', minute: '2-digit',
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
/*Câu 2a*/
const formatSeats=(event) =>{
  const left=event.capacity - event.registeredCount;
  return left <= 0 ?'Hết chỗ':`Còn ${left}/${event.capacity} chỗ`;
};
/*Câu 2b*/
const eventList=document.querySelector('#event-list');
const statusEl=document.querySelector('#status');
const form=document.querySelector('#search-form');
const keywordInput=document.querySelector('#keyword');
const renderEvents=(events) =>{
  const cards=events.map((event) =>{
    const card=document.createElement('article');
    card.className='card';
    const img=document.createElement('img');
    img.setAttribute('src', 'img/event.svg');
    img.setAttribute('alt', `Hình minh họa: ${event.name}`);
    const h2=document.createElement('h2');
    const link=document.createElement('a');
    link.setAttribute('href', `event-detail.html?id=${encodeURIComponent(event.id)}`);
    link.textContent=event.name;
    h2.append(link);
    const timeP=document.createElement('p');
    const time=document.createElement('time');
    time.setAttribute('datetime', event.startTime);
    time.textContent=formatDateTime(event.startTime);
    timeP.append(time);
    const place=document.createElement('p');
    place.textContent=event.location;
    const seats=document.createElement('p');
    const text=formatSeats(event);
    if(text === 'Hết chỗ'){
      const badge=document.createElement('span');
      badge.className='badge';
      badge.textContent=text;
      seats.append(badge);
    } else{
      seats.textContent=text;
    }
    card.append(img, h2, timeP, place, seats);
    return card;
  });
  eventList.replaceChildren(...cards);
}
/*Câu 2c*/
const loadEvents=async(keyword='') =>{
  statusEl.textContent='Đang tải…';
  const params=new URLSearchParams({pageSize:'50'});
  if(keyword!=='') params.set('q', keyword);
  try{
    const response= await fetch(`${API_URL}/api/events?${params}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data=await response.json();
    renderEvents(data.items);
    statusEl.textContent=data.items.length > 0 ? `Tìm thấy ${data.totalCount} sự kiện` : 'Không có sự kiện nào khớp từ khoá.';
  } catch{
    eventList.replaceChildren();
    statusEl.textContent='Không tải được dữ liệu, vui lòng thử lại.';
  }
};
form.addEventListener('submit', (e) =>{
  e.preventDefault();
  loadEvents(keywordInput.value.trim());
});

loadEvents();