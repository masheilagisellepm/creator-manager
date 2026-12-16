// Simple local store - gagana kahit walang Supabase pa.
// Pag naka-connect na Supabase, palitan mo lang ng supabase calls dito.
export const initialState = {
  folders: [
    {id:'1', name:'All Media', count: 12},
    {id:'2', name:'Daytime Set', count: 4},
    {id:'3', name:'Beach Set', count: 3},
    {id:'4', name:'Tip Menu', count: 1},
    {id:'5', name:'VIP Flyer', count: 1},
  ],
  scripts: [
    {id:'1', title:'convo-starter-001', preview:'Edit this script text...', groups:'CAPTIONS', price:'Free', media:'-', sent:0, earned:'-', status:'Active'},
    {id:'2', title:'convo-starter-002', preview:'Edit this script text...', groups:'CAPTIONS', price:'Free', media:'-', sent:0, earned:'-', status:'Active'},
  ],
  queue: [
    {id:'1', date:'2026-12-15', time:'5:45 pm', caption:'Just got home... long day. Who wants to help me relax?', price:''},
    {id:'2', date:'2026-12-15', time:'8:05 pm', caption:'New post scheduled', price:'$50'},
  ],
  chats: [
    {id:'1', name:'Dj070', handle:'@u152581653', preview:'so you think I\'m lying?', time:'4:08 PM', amount:'$51', status:'Expired', online:true},
    {id:'2', name:'Bradley', handle:'@u42999490', preview:'the last one? ugh, it\'s an old vi...', time:'3:43 PM', amount:'$218', status:'Expired', online:true},
    {id:'3', name:'Joe Doe', handle:'@u608133723', preview:'good to hear... same here, bee...', time:'1:47 PM', amount:'$71', status:'HOT', online:true},
    {id:'4', name:'Anthony', handle:'@solesearcher222', preview:'yup! i just thought you want an...', time:'1:46 PM', amount:'$180', status:'Off', online:false},
  ]
}
