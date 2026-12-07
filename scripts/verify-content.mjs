import assert from 'node:assert/strict';
import {correct, grammar, stages, normalize} from '../content/grammar.ts';
import {activities, groups} from '../content/speaking.ts';
import {vocabulary, vocabGroups} from '../content/vocabulary.ts';
import {discussions} from '../content/discussions.ts';
import {assessmentScenes, checkpoints, diagnostic, mockSteps} from '../content/assessments.ts';

function unique(xs){assert.equal(new Set(xs).size,xs.length,'Duplicate IDs or labels');}
unique([...grammar,...activities,...vocabulary,...discussions,...checkpoints,diagnostic].map(x=>x.id));
unique(vocabulary.map(v=>v.term.toLowerCase()));
unique(grammar.flatMap(l=>l.questions.map(q=>q.id)));
assert.ok(grammar.length>=30);
assert.ok(vocabulary.length>=120);
assert.ok(activities.length>=48);
assert.ok(discussions.length>=15);
assert.ok(activities.filter(a=>a.drill).length>=12);
for(const group of groups)assert.ok(activities.filter(a=>a.group===group).length>=8,group);
for(const group of vocabGroups)assert.ok(vocabulary.filter(a=>a.group===group).length>=30,group);
for(const l of grammar) {
 assert.ok(activities.some(a=>a.id===l.activity),l.id);
 assert.ok(l.prerequisites.every(id=>grammar.some(p=>p.id===id&&p.id!==l.id)),l.id);
 assert.ok(l.questions.length>=8&&l.examples.length>=3&&l.mr.length>10&&l.hi.length>10,l.id);
 if(l.origin==='adapted')assert.match(l.source,/FinalBook\.docx/);
}
for(const q of [...grammar,...checkpoints].flatMap(l=>l.questions)) {
 assert.ok(q.prompt&&q.feedback&&q.answers.every(a=>a.trim()),q.id);
 assert.ok(correct(q,q.answers[0]),q.id);
 if(q.options) {
   unique(q.options.map(normalize));
   assert.equal(q.options.filter(o=>correct(q,o)).length,1,q.id);
 }
}
for(const a of activities) {
 assert.ok(a.scenario&&a.prompt&&a.outline&&a.follow&&a.checklist.length>=4&&a.hints.length>=2&&a.seconds>=30,a.id);
 if(a.drill)assert.ok(a.drill.script&&a.drill.instruction,a.id);
}
for(const v of vocabulary)assert.ok(v.example&&v.meaning&&v.note&&v.practice.includes('___')&&v.answer,v.id);
for(const d of discussions)assert.ok(d.brief&&d.views[0].point!==d.views[1].point&&d.opening&&d.reply&&d.closing&&d.rubric.length>=3,d.id);
for(const id of mockSteps)assert.ok(activities.some(a=>a.id===id),id);
for(const c of [...checkpoints,diagnostic])if(c.activity)assert.ok(assessmentScenes.some(a=>a[0]===c.activity),c.id);
console.table(stages.map(stage=>({stage,grammar:grammar.filter(x=>x.stage===stage).length,speaking:activities.filter(x=>x.stage===stage).length,drills:activities.filter(x=>x.stage===stage&&x.drill).length,vocabulary:vocabulary.filter(x=>x.stage===stage).length,GD:discussions.filter(x=>x.stage===stage).length,checkpoints:checkpoints.filter(x=>x.stage===stage).length})));
console.log('Verified content structure, unique IDs, answer keys and links.');
