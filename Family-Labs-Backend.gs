/* Family Labs extension. Append to the existing Family Dashboard Code.gs, after
 * Creator Academy. Deploy a new version of the same web app. No secrets here. */
(function(){
  var B='BusinessPlans', H='FamilyHuddles';
  var BH=['Id','Created','Updated','Child','Title','Customer','Problem','Solution','Unit Cost','Unit Price','Units','Fixed Cost','Status','Feedback','Result'];
  var HH=['Id','Date','Updated','Mission','Commitments','Demo','Wins','Challenges','Private Notes'];
  function sheetFor(n,head,create){
    var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName(n);
    if(!s&&create){s=ss.insertSheet(n);s.getRange(1,1,1,head.length).setValues([head]).setFontWeight('bold');s.setFrozenRows(1);}
    if(s){var actual=s.getRange(1,1,1,head.length).getValues()[0];if(head.some(function(k,i){return actual[i]!==k;}))throw new Error('The '+n+' sheet headers do not match the expected format.');}
    return s;
  }
  function rows(n,head){var s=sheetFor(n,head,false);if(!s||s.getLastRow()<2)return [];return s.getRange(2,1,s.getLastRow()-1,head.length).getValues().map(function(r,i){var o={row:i+2};head.forEach(function(k,j){o[k]=r[j];});return o;});}
  function cell(v){return typeof v==='string'&&/^\s*[=+\-@]/.test(v)?"'"+v:v;}
  function add(n,head,values){sheetFor(n,head,true).appendRow(values.map(cell));}
  function patch(n,head,p,values){var s=sheetFor(n,head,true);values.Updated=new Date();Object.keys(values).forEach(function(k){s.getRange(p.row,head.indexOf(k)+1).setValue(cell(values[k]));});}
  function txt(v,max,min){var s=String(v==null?'':v).trim();if(s.length>max||s.length<(min||0))throw new Error('Please provide the requested text within the character limit.');if(/[\u0000-\u0008\u000B-\u001F]/.test(s))throw new Error('Use normal text.');return s;}
  function childText(v,max,min){var s=txt(v,max,min);if(/\b(fuck\w*|shit\w*|bitch\w*|cunt\w*|asshole\w*|porn\w*|nigg\w*|whore\w*)\b/i.test(s))throw new Error('Use respectful, age-appropriate words. Ask a parent for help.');return s;}
  function amount(v,max,integer){if(typeof v!=='number'&&typeof v!=='string')throw new Error('Enter valid numbers.');if(String(v).trim()==='')throw new Error('Enter valid numbers.');var n=Number(v);if(!isFinite(n)||n<0||n>max||(integer&&!Number.isInteger(n)))throw new Error('Enter a nonnegative number in the allowed range.');return integer?n:Math.round(n*100)/100;}
  function pick(n,h,id){var p=rows(n,h).filter(function(x){return x.Id===id;})[0];if(!p)throw new Error('Record not found.');return p;}
  function parentList(req,role){if(req.parent===true&&role!=='parent')throw new Error('This needs the Parent PIN.');return req.parent===true&&role==='parent';}
  function businessView(p,parent){
    var approved=['Approved','Pitched','Experiment','Complete'].indexOf(p.Status)>=0;
    var o={id:p.Id,child:p.Child,title:parent||approved?p.Title:'Idea awaiting parent review',status:p.Status,feedback:parent||p.Status==='Returned'||approved?p.Feedback:''};
    if(parent||approved)Object.assign(o,{customer:p.Customer,problem:p.Problem,solution:p.Solution,unitCost:p['Unit Cost'],unitPrice:p['Unit Price'],units:p.Units,fixedCost:p['Fixed Cost'],result:p.Result||''});
    return o;
  }
  function businessList(req,role){var parent=parentList(req,role);return {version:1,plans:rows(B,BH).filter(function(p){return parent||p.Status!=='Archived';}).reverse().map(function(p){return businessView(p,parent);})};}
  function businessSubmit(req){
    var kid=PARTS.people().filter(function(p){return p.role==='kid'&&p.name===req.child;})[0];if(!kid)throw new Error('Select a child from the family roster.');
    if(req.agreed!==true)throw new Error('Agree to the Creator Code first.');
    if(rows(B,BH).filter(function(p){return p.Child===kid.name&&p.Status==='Submitted';}).length>=5)throw new Error('Finish existing parent reviews first.');
    var now=new Date(),id=Utilities.getUuid();
    add(B,BH,[id,now,now,kid.name,childText(req.title,70,3),childText(req.customer,120,3),childText(req.problem,400,10),childText(req.solution,400,10),amount(req.unitCost,10000),amount(req.unitPrice,10000),amount(req.units,1000,true),amount(req.fixedCost,10000),'Submitted','','']);
    return {id:id};
  }
  function businessReview(req){
    var p=pick(B,BH,req.id),status=String(req.status||''),from=p.Status;
    var allowed={Submitted:['Approved','Returned','Archived'],Returned:['Approved','Archived'],Approved:['Pitched','Returned','Archived'],Pitched:['Experiment','Returned','Archived'],Experiment:['Complete','Returned','Archived'],Complete:['Archived'],Archived:[]};
    if(!allowed[from]||allowed[from].indexOf(status)<0)throw new Error('Choose the next available stage.');
    var feedback=childText(req.feedback,400),result=childText(req.result,500);
    if(status==='Approved'&&req.reviewed!==true)throw new Error('Confirm the plan is appropriate and privacy-safe.');
    if(status==='Returned'&&!feedback)throw new Error('Give constructive feedback.');
    if((status==='Experiment'||status==='Complete')&&result.length<5)throw new Error('Record the supervised test plan or what was learned.');
    var updates={Status:status,Feedback:feedback||p.Feedback||''};if(result)updates.Result=result;
    patch(B,BH,p,updates);return {ok:true};
  }
  function dateStr(v){if(v instanceof Date)return Utilities.formatDate(v,SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(),'yyyy-MM-dd');return String(v||'');}
  function huddleView(p,parent){
    var o={id:p.Id,date:dateStr(p.Date),mission:p.Mission,commitments:p.Commitments,demo:p.Demo};
    if(parent)Object.assign(o,{wins:p.Wins,challenges:p.Challenges,notes:p['Private Notes']});return o;
  }
  function huddleList(req,role){var parent=parentList(req,role),list=rows(H,HH).sort(function(a,b){return dateStr(b.Date).localeCompare(dateStr(a.Date))||new Date(b.Updated)-new Date(a.Updated);});return {version:1,latest:list.length?huddleView(list[0],false):null,meetings:parent?list.slice(0,100).map(function(p){return huddleView(p,true);}):[]};}
  function huddleSave(req){
    var d=String(req.date||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||isNaN(Date.parse(d+'T00:00:00Z'))||new Date(d+'T00:00:00Z').toISOString().slice(0,10)!==d)throw new Error('Choose a valid meeting date.');
    var fields={Date:d,Mission:txt(req.mission,220,3),Commitments:txt(req.commitments,800),Demo:txt(req.demo,300),Wins:txt(req.wins,1200),Challenges:txt(req.challenges,1200),'Private Notes':txt(req.notes,2000)};
    if(req.sharedReviewed!==true)throw new Error('Confirm that the mission, commitments and demo note are suitable for the family dashboard.');
    if(req.id){var p=pick(H,HH,req.id);patch(H,HH,p,fields);return {id:p.Id};}
    var id=Utilities.getUuid(),now=new Date();add(H,HH,[id,d,now,fields.Mission,fields.Commitments,fields.Demo,fields.Wins,fields.Challenges,fields['Private Notes']]);return {id:id};
  }
  var L='CreatorLearning', LH=['Id','Created','Updated','Child','Kind','Key','Text','Evidence','Status'];
  var SKILLS=['Design','Logic','Programming','Data literacy','Debugging','Entrepreneurship','Presentation','Responsible AI'];
  var MISSIONS=['Game design','Testing and debugging','Spreadsheets and data','Websites and communication','Educational games','Product design','Entrepreneurship','Family demo day'];
  function validChild(v){var p=PARTS.people().filter(function(x){return x.role==='kid'&&x.name===v;})[0];if(!p)throw new Error('Select a child from the roster.');return p.name;}
  function learningList(req,role){var parent=parentList(req,role);return {version:1,entries:rows(L,LH).filter(function(p){return parent||p.Status!=='Archived';}).reverse().map(function(p){var o={id:p.Id,child:p.Child,kind:p.Kind,key:p.Kind==='Journal'&&!parent&&p.Status!=='Shared'?'Journal awaiting parent review':p.Key,status:p.Status,date:dateStr(p.Updated)};if(p.Kind==='Journal'){if(parent||p.Status==='Shared')o.text=p.Text;if(parent)o.evidence=p.Evidence;}else if(parent)o.evidence=p.Evidence;return o;})};}
  function journalSubmit(req){var kid=validChild(req.child);if(req.agreed!==true)throw new Error('Agree to the Creator Code first.');if(rows(L,LH).filter(function(p){return p.Child===kid&&p.Kind==='Journal'&&p.Status==='Submitted';}).length>=10)throw new Error('Finish parent reviews first.');var now=new Date(),id=Utilities.getUuid();add(L,LH,[id,now,now,kid,'Journal',childText(req.title,70,3),childText(req.text,1000,10),'','Submitted']);return {id:id};}
  function learningReview(req){
    if(req.kind==='Journal'){var p=pick(L,LH,req.id);if(p.Kind!=='Journal'||['Shared','Archived'].indexOf(req.status)<0||p.Status==='Archived')throw new Error('Invalid journal review.');if(req.status==='Shared'&&req.reviewed!==true)throw new Error('Confirm the entry is appropriate for the family.');patch(L,LH,p,{Status:req.status,Evidence:txt(req.evidence,400)});return {ok:true};}
    var kid=validChild(req.child),kind=String(req.kind||''),key=String(req.key||''),status=String(req.status||'');
    if(!((kind==='Skill'&&SKILLS.indexOf(key)>=0)||(kind==='Mission'&&MISSIONS.indexOf(key)>=0))||['Practicing','Verified'].indexOf(status)<0)throw new Error('Choose a skill or mission and a valid status.');
    var evidence=txt(req.evidence,500,status==='Verified'?5:0);if(status==='Verified'&&req.reviewed!==true)throw new Error('Confirm the child demonstrated the skill or mission.');
    var old=rows(L,LH).filter(function(p){return p.Child===kid&&p.Kind===kind&&p.Key===key;})[0];
    if(old)patch(L,LH,old,{Status:status,Evidence:evidence});else{var now=new Date();add(L,LH,[Utilities.getUuid(),now,now,kid,kind,key,'',evidence,status]);}
    return {ok:true};
  }
  ACTIONS.creatorLearningList={run:learningList};
  ACTIONS.creatorJournalSubmit={run:journalSubmit,writes:true};
  ACTIONS.creatorLearningReview={run:learningReview,parentOnly:true,writes:true};
  ACTIONS.businessList={run:businessList};
  ACTIONS.businessSubmit={run:businessSubmit,writes:true};
  ACTIONS.businessReview={run:businessReview,parentOnly:true,writes:true};
  ACTIONS.huddleList={run:huddleList};
  ACTIONS.huddleSave={run:huddleSave,parentOnly:true,writes:true};
})();
