export type Stage = 'Foundation' | 'Application' | 'Placement & Workplace';
export const stages: Stage[] = ['Foundation', 'Application', 'Placement & Workplace'];
export type Question = { id:string; prompt:string; answers:string[]; options?:string[]; feedback:string; open?:boolean };
export type Lesson = { id:string; title:string; stage:Stage; topic:string; explain:string; mr:string; hi:string; examples:string[]; mistake:string; source:string; origin:'adapted'|'newly authored'; activity:string; questions:Question[]; prerequisites:string[] };
const lessons: Lesson[] = [];
const book = 'FinalBook.docx';
function add(id:string,title:string,stage:number,topic:string,activity:string,source:string,explain:string,mr:string,hi:string,examples:string,mistake:string,practice:string,spoken:string, prerequisite?:string) {
  const questions: Question[] = practice.trim().split('\n').map((line,i)=>{
    const [prompt, choices, feedback] = line.split('|');
    const [accepted, ...distractors] = choices.split('/');
    const answers = accepted.split('~');
    const options = distractors.length ? [...distractors.slice(0,i% (distractors.length+1)),answers[0],...distractors.slice(i%(distractors.length+1))] : undefined;
    return { id:id+'-'+(i+1), prompt, answers, options, feedback };
  });
  const [prompt,answer] = spoken.split('|');
  questions.push({id:id+'-speaking',prompt,answers:[answer],feedback:'Compare the sample with your response. Check the target form and whether the listener can follow your point.',open:true});
  lessons.push({id,title,stage:stages[stage],topic,activity,source:source ? book+' · '+source : '',origin:source?'adapted':'newly authored',explain,mr,hi,examples:examples.split('|'),mistake,questions,prerequisites:prerequisite?[prerequisite]:[]});
}
add('parts','Parts of speech and word forms',0,'Fundamentals','campus-club','Noun and Word Forms, indexed pp. 2–3, 88–89','A noun names a person, thing or idea; a verb shows an action or state. Adjectives describe nouns and adverbs modify verbs, adjectives or other adverbs. In an interview, choose the word form for the job it does in your sentence.','नाम व्यक्ती, वस्तू किंवा कल्पना दर्शवते. क्रियापद कृती सांगते.','संज्ञा नाम बताती है और क्रिया काम बताती है।','We reached a decision. (noun)|We decided to retest. (verb)|The test ran successfully. (adverb)','We made an improve. → We made an improvement. After an, use the noun.',`
Name the noun: Priya showed confidence.|confidence/showed|Confidence names a quality.
We ___ to simplify the form. (decision, decide)|decided/decision|The story describes a finished choice, so use a past verb.
Our demo was a ___. (success, successful)|success/successful|An article introduces a noun here.
The demo ran ___.|smoothly/smooth|The word describes how it ran.
We need to ___ the existing process.|improve/improvement|After to here, use a base verb.
Change create to the noun naming what was made.|creation|Creation is the noun.
Correct: The team communicated clear.|The team communicated clearly|Use an adverb to describe how the team communicated.
`,'Describe your club using an action verb and a noun naming the result.|We organised a workshop. The turnout surprised us.');
add('structure','Build complete sentences',0,'Fundamentals','routine','','Start with a subject and a complete verb. Add an object if the action needs one. If you begin with a reason or a time clause, finish the thought with a main clause.','वाक्यात कर्ता आणि पूर्ण क्रियापद असावे.','वाक्य में कर्ता और पूरी क्रिया रखें।','Our team tested the app. (subject + verb + object)|The prototype works. (no object needed)|When class ended, we rehearsed. (time clause + main clause)','Because the server failed. → We switched to a local copy because the server failed.',`
Which is a complete sentence?|The build failed./Because the build failed./After the build|The first sentence expresses a full thought.
Find the subject: Our mentor checked the report.|Our mentor/the report/checked|The mentor performed the action.
Find the object: I updated the README.|the README/I/updated|The README receives the action.
Order: tested / the sensor / we.|We tested the sensor|A statement usually starts with its subject.
Add is: The prototype ready.|The prototype is ready|Ready needs a linking verb here.
Which verb needs no object here?|arrived/submitted/checked|The guests arrived is complete.
Join using because: We stopped. The motor overheated.|We stopped because the motor overheated|The reason comes after because.
`,'Give a complete sentence about a campus routine with a time clause.|When the lab opens, I check the sensors.');
add('articles','Articles and determiners',0,'Fundamentals','directions','Noun Worksheet, pp. 2–3 (countability items)','Use a or an for one nonspecific countable thing. Choose by the first sound. Use the when the listener can identify the thing. Use some with plural or uncountable nouns when quantity is unspecified.','a किंवा an निवडताना सुरुवातीचा आवाज ऐका. ठरावीक वस्तूसाठी the वापरा.','a या an के लिए पहली ध्वनि सुनें। पहचानी हुई चीज़ के लिए the लगाएँ।','I attended an HR session. (aitch begins with a vowel sound)|She studies at a university. (starts with a y sound)|We discussed the prototype shown yesterday. (identified)','I need an equipment. → I need some equipment. Equipment is uncountable.',`
We need ___ hour for testing.|an/a|Hour starts with a vowel sound.
A recruiter visited. ___ recruiter asked about our project.|The/A/An|The listener knows which recruiter.
Could you share ___ information?|some/a/an|Information is uncountable.
Choose the past interview venue: I went to ___ same venue.|the/a/an|Same identifies one venue.
Fill in a or an: ___ useful example.|a/an|Useful starts with a y sound.
Correct: I received an advice.|I received some advice~I received advice~I received a piece of advice|Uncountable advice can take some or a piece of.
Which fits: ___ candidates were waiting outside.|Several/Much/An|Several modifies plural countable nouns.
`,'Recommend one resource and specify which version you used.|I tried an online course. The free version includes quizzes.');
add('agreement','Subject–verb agreement',0,'Fundamentals','routine','Simple Present Worksheet, pp. 24–27','Match your verb to the subject, even when another noun sits between them. In the simple present, a third-person singular subject usually takes an -s form. With does, the next verb stays in its base form.','क्रियापद जवळच्या नामाशी नाही, कर्त्याशी जुळते.','क्रिया पास की संज्ञा से नहीं, कर्ता से मेल खाती है।','The list of tools is ready. (list is singular)|Our two mentors work remotely. (plural)|Does the sensor work? (does carries agreement)','The list of tasks are ready. → The list of tasks is ready.',`
The set of instructions ___ clear.|is/are|Set is singular.
The sensors ___ different readings.|give/gives|Sensors is plural.
Each volunteer ___ a badge.|gets/get|Each volunteer is singular.
My laptop and phone ___ charged.|are/is|Two items joined by and take a plural verb here.
Correct: She don't check the reports.|She does not check the reports~She doesn't check the reports|Use does not with she.
There ___ two openings on the team.|are/is|The noun phrase after the verb is plural.
Does your mentor ___ your code?|review/reviews|Use the base verb after does.
`,'Describe one thing your mentor does and two things your teammates do.|My mentor reviews plans. My teammates run tests and log bugs.');
add('plurals','Singular, plural and countability',0,'Fundamentals','directions','Noun Worksheet, pp. 2–3','Use plural forms for countable things above one. Some plurals change shape, like people and children. Use a unit like a piece of when you need to count an uncountable noun.','मोजता न येणाऱ्या नामासाठी a piece of सारखे एकक वापरा.','न गिनी जाने वाली संज्ञा के लिए a piece of जैसी इकाई लगाएँ।','Two people attended. (irregular plural)|We logged three issues. (regular plural)|Could you give me two pieces of advice? (units)','We need new equipments. → We need new equipment.',`
Two ___ volunteered.|people/persons are|People is the usual plural in conversation.
One ___ crossed the workshop floor.|person/people|One takes a singular noun.
Correct: These childs are at the science fair.|These children are at the science fair|The plural of child is children.
Pick: We moved three ___ of furniture.|pieces/furnitures|Furniture is uncountable.
Plural of battery?|batteries/batterys|Change consonant + y to ies.
Do we have ___ time before the call?|much/many|Time is uncountable here.
Correct: She shared three informations.|She shared three pieces of information~She shared three items of information|Count units of information.
`,'List two things you can count and one resource you cannot count.|We brought two laptops, three cables and some equipment.');
add('pronouns','Pronouns and clear references',0,'Fundamentals','clarify','Pronoun Worksheet, pp. 4–6','Use I, she, he, we and they as subjects; use me, her, him, us and them as objects. Make sure your listener knows what a pronoun refers to. This and these point to nearby things; that and those can point farther away.','सर्वनाम कोणासाठी आहे ते श्रोत्याला स्पष्ट झाले पाहिजे.','श्रोता समझ सके कि सर्वनाम किसके लिए है।','She sent us the link. (subject and object)|These are our latest charts. (near, plural)|Their slides are ready. (ownership)','Me and Neha tested it. → Neha and I tested it.',`
The trainer sent ___ a checklist. (we/us)|us/we|Use an object form after sent.
___ are the files on my screen. (This/These)|These/This|Files is plural.
Arjun and ___ will present. (I/me)|I/me|The people form the subject.
The keys are ___. (their/theirs)|theirs/their|Use theirs without a following noun.
Fill in: I watched ___ test the circuit. (they/them)|them/they|Them receives the action watched.
Fill in: It is ___ responsibility. (she/her)|her/she|Her shows possession before a noun.
Correct: Me submitted the form.|I submitted the form|I is the subject form.
`,'Explain who should take the next action in a team chat without ambiguous pronouns.|Riya can review the form, then she can send it to the faculty coordinator.');
add('modifiers','Adjectives and adverbs',0,'Fundamentals','describe-chart','Adjective and Word Forms worksheets, pp. 7–9, 88–89','Use adjectives for qualities and adverbs for how, when or how much. After linking verbs like seem, look and feel, use an adjective to describe the subject.','नामासाठी विशेषण आणि कृती कशी झाली यासाठी क्रियाविशेषण वापरा.','विशेषण संज्ञा बताता है और क्रियाविशेषण बताता है काम कैसे हुआ।','The circuit looks safe. (adjective)|I explained the steps clearly. (adverb)|The response was surprisingly fast. (adverb modifies adjective)','I spoke confident. → I spoke confidently.',`
The slides look ___.|professional/professionally|Look links the subject to an adjective.
She explained the issue ___.|calmly/calm|Calmly describes how she explained it.
We found a ___ solution.|practical/practically|Practical modifies solution.
The tester worked ___.|hard/hardly|Hard means with effort; hardly means almost not.
Correct: They answered polite.|They answered politely|Modify the action with an adverb.
Choose the adjective: Our code is extremely readable.|readable/extremely/code|Readable describes the code.
The meeting went ___.|well/good|Well tells how it went.
`,'Describe a tool and the way you used it.|The dashboard is simple. I used it carefully during testing.');
add('time','Prepositions of time',0,'Fundamentals','schedule','Preposition of Time, pp. 18–19','Use at for clock times, on for days, in for months and years, by for deadlines, and until for continuing up to a time. Use since for the starting point and for for the duration.','वेळेसाठी at, दिवसासाठी on आणि अंतिम मुदतीसाठी by वापरा.','समय के लिए at, दिन के लिए on और अंतिम समय के लिए by लगाएँ।','The interview starts at noon.|Please upload it by Friday. (deadline)|I practised for two weeks. (duration)','I studied here since three years. → I have studied here for three years.',`
The call starts ___ 9 a.m.|at/in/on|Use at with a clock time.
We meet ___ Monday.|on/at/in|Use on with weekdays.
The internship begins ___ June.|in/on/at|Use in with months.
Send the report ___ 4 p.m. at the latest.|by/until/since|By sets the deadline.
I will stay ___ 4 p.m.|until/by/since|Until shows that staying continues up to 4.
We have used it ___ August.|since/for/during|Since names the starting point.
Correct: I practised since three hours yesterday.|I practised for three hours yesterday~I practiced for three hours yesterday|For introduces duration.
`,'Arrange a rehearsal and give a deadline.|Let’s meet at four on Thursday. Please share the slides by noon.');
add('place','Prepositions of place',0,'Fundamentals','directions','Preposition of Place, pp. 20–23','Use in for a space or container, on for a surface, and at for a point or venue. Between names a position relative to two points. Choose the preposition that makes directions clear.','आत असल्यास in, पृष्ठभागावर असल्यास on आणि ठिकाणासाठी at वापरा.','अंदर के लिए in, सतह के लिए on और स्थान-बिंदु के लिए at लगाएँ।','The form is in my bag.|Our poster is on the wall.|Meet us at the main gate.','The keys are in the table. → The keys are on the table. Use on when they rest on top.',`
The notebook is inside the drawer: it is ___ the drawer.|in/on/at|In marks a container.
There is a sticker on the surface: it is ___ the lid.|on/in/at|On marks a surface.
Meet ___ the reception desk.|at/in/under|At identifies a meeting point.
The room is ___ the lab and library.|between/among/through|Between fits the two named places.
The bag is below the desk: it is ___ the desk.|under/over/on|Under means below.
Reorder: beside / the projector / is / the laptop.|The laptop is beside the projector~The projector is beside the laptop|Either subject gives the same relative position.
Which means immediately beside?|next to/across from/inside|Next to means beside.
`,'Give directions from the gate to your lab.|Meet at the gate. The lab is between the library and the canteen.');
add('conjunctions','Conjunctions and sentence links',0,'Fundamentals','opinion','Conjunction Worksheet, pp. 10–12','Link ideas according to their relationship. And adds, but contrasts, because explains a reason, and so introduces a result. Use one effective connector for the relationship.','कारणासाठी because, परिणामासाठी so आणि विरोधासाठी but वापरा.','कारण के लिए because, परिणाम के लिए so और विरोध के लिए but लगाएँ।','I wrote the script and Meera made the slides. (addition)|Our first test failed, so we checked the wiring. (result)|We finished on time although a sensor broke. (contrast)','Although it rained, but we came. → Although it rained, we came.',`
It broke, ___ we used a spare.|so/because/or|The spare is the result.
We ran another test ___ the reading was unstable.|because/so/or|The unstable reading is the reason.
I can meet at four ___ at five.|or/because/so|Or gives a choice.
The script was short, ___ it was effective.|but/because/or|But signals a contrast.
Join with and: I booked the room. Riya brought the cable.|I booked the room and Riya brought the cable|And adds related information.
Remove the extra connector: Although it was late, but we continued.|Although it was late, we continued|Although already links the contrast.
We can start ___ the judge arrives.|when/so/but|When introduces the time.
`,'Explain a setback and result using two different connectors.|We could not connect because the router failed, so we ran the demo offline.');
add('punctuation','Punctuation for readable messages',0,'Fundamentals','status','','End full thoughts with periods and direct questions with question marks. Mark possession or a contraction with an apostrophe. Separate joined full sentences with an appropriate connector or a full stop.','पूर्ण वाक्याच्या शेवटी पूर्णविराम आणि थेट प्रश्नानंतर प्रश्नचिन्ह लावा.','पूरे वाक्य के बाद पूर्णविराम और सीधे सवाल के बाद प्रश्नचिह्न लगाएँ।','Could you share the link? (direct question)|The mentor’s notes are useful. (one mentor owns the notes)|It’s ready. (it is)','I sent the file, it arrived. → I sent the file. It arrived.',`
What ends a direct question?|question mark/full stop/comma|A direct question takes a question mark.
Which clearly means the notes of one mentor?|the mentor’s notes/the mentors notes/the mentors’ notes|Apostrophe plus s marks singular possession.
Choose the contraction for it is.|it’s/its/its’|The apostrophe replaces a missing letter.
Which is possessive here: The app saved ___ settings.|its/it’s|Its shows belonging.
Which separates two independent sentences correctly?|I called. She answered./I called, she answered./I called she answered.|Use a full stop or an appropriate conjunction.
Which signals direct address?|Thanks, Anita./Thanks Anita,./Thanks Anita.|The comma separates the name from thanks.
Choose the correct list.|Bring a laptop, a cable and a notebook./Bring a laptop a cable and a notebook.|Commas separate the items in a list.
`,'Read a two-sentence status update aloud, then write it with punctuation.|The report is ready. Could you review it today?');
add('errors','Common sentence errors',0,'Fundamentals','clarify','','Check for a missing subject or verb, double negatives, and repeated subjects. Say the sentence aloud and ask who did what. Break long sentences into complete thoughts.','कर्ता किंवा क्रियापद राहिले आहे का आणि दोन नकार आहेत का ते तपासा.','कर्ता, क्रिया और दोहरे नकार की जाँच करें।','I agree with your point. (agree is a verb)|We discussed the budget. (no about)|We did not find any errors. (one negative)','I am agree with you. → I agree with you.',`
Choose the standard sentence.|I agree with the plan./I am agree with the plan.|Agree is the main verb.
Correct: We discussed about the budget.|We discussed the budget~We talked about the budget|Discuss takes a direct object.
Choose a complete thought.|We waited for the recruiter./While waiting for the recruiter.|The second wording is a fragment on its own.
Correct: She did not find nothing.|She did not find anything~She found nothing|A single negative expresses the meaning.
Correct: My mentor she reviewed it.|My mentor reviewed it~She reviewed it|Use one subject for this clause.
Choose: Please ___ when the link works.|let me know/revert back me|Let me know is a natural request for an update.
Correct: We completed last week the project.|We completed the project last week~Last week we completed the project|Place the object next to the verb.
`,'Say a clear correction to a teammate’s misunderstanding.|We discussed the budget yesterday. We did not approve it.');

type TenseRow = [id:string,title:string,pages:string,use:string,mr:string,hi:string,activity:string,model:string,negative:string,question:string,error:string,aux:string,ending:string,subjects:string,forms:string];
const tenses:TenseRow[] = [
['present','Simple Present','24–27','Introduce yourself, describe a routine or state a current responsibility. Add -s or -es for he, she or it; use does + base verb in questions and negatives.','सवय आणि सध्याची जबाबदारी सांगा. he/she सोबत क्रियापदाला s लावा.','आदत या वर्तमान ज़िम्मेदारी बताने के लिए इसका प्रयोग करें। he/she के साथ s लगाएँ।','intro','I maintain the lab inventory on Fridays.','Riya does not maintain the lab inventory.','Does Riya maintain the lab inventory?','Riya maintain the lab inventory. → Riya maintains the lab inventory.','does','after every sprint','Our lead~We','check~checks~check'],
['present-cont','Present Continuous','28–31','Report work in progress using am, is or are plus the -ing form. Contrast a temporary action with your usual routine.','सध्या सुरू असलेल्या कामासाठी am/is/are आणि -ing वापरा.','अभी चल रहे काम के लिए am/is/are और -ing लगाएँ।','status','I am testing the login screen now.','We are not testing payments today.','Are you testing the login screen?','She testing the app. → She is testing the app.','is','right now','Meera~They','debug~is debugging~are debugging'],
['present-perf','Present Perfect','32–35','Connect a completed action or experience to now, using have or has plus the past participle. Choose simple past when you give a finished time like yesterday.','आत्ताशी संबंध असलेल्या कामासाठी have/has आणि तिसरे रूप वापरा.','अभी से जुड़े काम के लिए have/has और क्रिया का तीसरा रूप लगाएँ।','status','I have submitted the build.','The team has not approved the build yet.','Have you submitted the build?','I have submitted it yesterday. → I submitted it yesterday.','has','already','Ananya~We','write~has written~have written'],
['present-perf-cont','Present Perfect Continuous','36–38','Show activity continuing from the past until now. Use have or has been + -ing. Since introduces a start; for introduces an amount of time.','पूर्वी सुरू होऊन आतापर्यंत चाललेल्या कामासाठी have/has been आणि -ing वापरा.','पहले से अब तक चल रहे काम के लिए have/has been और -ing लगाएँ।','progress-call','I have been testing the app since Monday.','We have not been testing it for long.','Have you been testing it all morning?','She has been test it. → She has been testing it.','has','for two hours','Asha~We','monitor~has been monitoring~have been monitoring'],
['past','Simple Past','39–43','Explain finished work using a past verb. Regular verbs often end in -ed; went, wrote and built are irregular. Use did + base verb in questions and negatives.','पूर्ण झालेल्या कामासाठी भूतकाळ वापरा. did नंतर मूळ क्रियापद वापरा.','पूरा हो चुके काम के लिए भूतकाल लगाएँ। did के बाद मूल क्रिया आती है।','project','I built the reporting screen last month.','I did not build the payment screen.','Did you build the reporting screen?','I did not built the screen. → I did not build the screen.','did','yesterday','Our lead~We','write~wrote~wrote'],
['past-cont','Past Continuous','44–47','Set the scene for a past event with was or were + -ing. Use simple past for a brief event that interrupts the longer action.','भूतकाळात सुरू असलेल्या कृतीसाठी was/were आणि -ing वापरा.','बीते समय में चल रही क्रिया के लिए was/were और -ing लगाएँ।','story','I was presenting when the sound failed.','We were not using the projector then.','Were you presenting when the call dropped?','They was rehearsing. → They were rehearsing.','was','when the Wi-Fi failed','She~We','present~was presenting~were presenting'],
['past-perf','Past Perfect','48–52','Use had + past participle to signal what was already complete before another point in the past. Name the later event so the listener can place both events.','भूतकाळातील दुसऱ्या घटनेआधी जे झाले त्यासाठी had आणि तिसरे रूप वापरा.','बीती हुई दूसरी घटना से पहले पूरे काम के लिए had और तीसरा रूप लगाएँ।','failure','We had backed up the data before the laptop failed.','We had not backed up the final file before it failed.','Had you backed up the final file before it failed?','We had took a backup. → We had taken a backup.','had','before the panel arrived','She~We','write~had written~had written'],
['past-perf-cont','Past Perfect Continuous','53–55','Look back from a past event to an activity that had been going on. Use had been + -ing and give a duration where it helps the story.','भूतकाळातील घटनेपूर्वी चालू असलेल्या कृतीसाठी had been आणि -ing वापरा.','बीती घटना से पहले चल रहे काम के लिए had been और -ing लगाएँ।','challenge','We had been rehearsing for a week before the showcase.','We had not been rehearsing for long when the call came.','Had you been rehearsing before the room booking changed?','We had been rehearse. → We had been rehearsing.','had','for a week before the demo','She~We','practise~had been practising~had been practising'],
['future','Simple Future','56–59','Use will + base verb for promises, offers and predictions. Use going to when describing an intention you already formed.','आश्वासनासाठी will आणि मूळ क्रियापद वापरा. आधीचा बेत सांगताना going to वापरा.','वादे के लिए will और मूल क्रिया लगाएँ। पहले से बनी योजना के लिए going to लगाएँ।','schedule','I will send the updated link today.','We will not change the deadline.','Will you send us the link?','She will sends it. → She will send it.','will','after class','She~We','check~will check~will check'],
['future-cont','Future Continuous','60–62','Use will be + -ing for activity that will be in progress at a stated future time. It can help listeners plan around your availability.','भविष्यातील विशिष्ट वेळी चालू असलेल्या कामासाठी will be आणि -ing वापरा.','भविष्य के किसी समय चल रहे काम के लिए will be और -ing लगाएँ।','schedule','At noon I will be attending an interview.','We will not be using the lab at noon.','Will you be using the lab at noon?','She will be meet the mentor. → She will be meeting the mentor.','will','at noon tomorrow','She~We','test~will be testing~will be testing'],
['future-perf','Future Perfect','63–66','Point to a result that will already be complete by a future deadline. Use will have + past participle, often with by.','मुदतीआधी पूर्ण झालेल्या परिणामासाठी will have आणि तिसरे रूप वापरा.','भविष्य की समय-सीमा तक पूरे परिणाम के लिए will have और तीसरा रूप लगाएँ।','deadline','By Friday I will have sent the report.','We will not have sent it by noon.','Will you have sent it by Friday?','She will have wrote it. → She will have written it.','will','by Friday noon','She~We','write~will have written~will have written'],
['future-perf-cont','Future Perfect Continuous','67–70','Look forward to a date and state how long an activity will have continued. Use will have been + -ing. This is useful for reporting experience or monitoring duration.','भविष्यातील तारखेपर्यंत काम किती काळ सुरू असेल यासाठी will have been आणि -ing वापरा.','भविष्य की तारीख तक काम की अवधि बताने के लिए will have been और -ing लगाएँ।','metrics','By July I will have been mentoring for six months.','By July she will not have been mentoring for six months.','How long will you have been mentoring by July?','I will has been mentoring. → I will have been mentoring.','will','for six months by July','She~We','mentor~will have been mentoring~will have been mentoring']
];
for (const [id,title,pages,use,mr,hi,activity,model,negative,question,error,aux,ending,subjects,forms] of tenses) {
  const [one,many]=subjects.split('~');
  const [verb,oneForm,manyForm]=forms.split('~');
  const wrong = oneForm===verb ? verb+'s' : verb;
  const [errorLine,correction]=error.split(' → ');
  const reordered=model.replace(/\.$/,'').split(' ');
  const shuffled=[...reordered.slice(2),...reordered.slice(0,2)].join(' · ');
  const placementObject = ({'present':'the checklist','present-cont':'the app','present-perf':'the report','present-perf-cont':'the logs',past:'the summary','past-cont':'the demo','past-perf':'the report','past-perf-cont':'the demo','future':'the link','future-cont':'the app','future-perf':'the report','future-perf-cont':'new interns'} as Record<string,string>)[id];
  add(id,title,1,'Tenses',activity,title+' worksheet, pp. '+pages,use,mr,hi,[model,negative,question].join('|'),error,
`Choose the verb phrase for the lesson tense: ${one} ___ ${placementObject} ${ending}.|${oneForm}/${wrong}|Use the ${title.toLowerCase()} form for this subject and time reference.
Supply the ${title.toLowerCase()} of “${verb}”: ${many} ___ ${placementObject} ${ending}.|${manyForm}${id==='past-perf-cont'?'~had been practicing':''}|The subject and the time expression determine the verb form.
Correct the worked error: ${errorLine}|${correction.replace(/\.$/,'')}|Review the corrected verb phrase and keep the original meaning.
Find the first auxiliary in this question: ${question}|${aux==='has'&&question.startsWith('Have')?'have':aux==='was'&&question.startsWith('Were')?'were':aux}|Identify the helping verb that begins the question pattern.
Put these words in the same order as the first model: ${shuffled}|${model.replace(/\.$/,'')}|Compare subject, verb and time phrase with the model.
Which sentence denies the work described?|${negative}/${model}|The negative uses not after the first helping verb.
Which sentence is a direct question?|${question}/${model}|In a direct question the helping verb comes before the subject, after any question word.`,
  (id==='past'?'In 60 seconds, explain your personal contribution to a project and its outcome.':'Give a short placement answer using the '+title.toLowerCase()+'.')+'|'+(id==='past'?'I built the reporting screen and tested it with five classmates. Their feedback helped me simplify the filters.':model),id==='present'?'agreement':'present');
}

function compact(id:string,title:string,stage:number,topic:string,activity:string,source:string,body:string) {
  const [explain,mr,hi,examples,mistake,...rest] = body.trim().split('\n');
  const spoken=rest.pop()!;
  add(id,title,stage,topic,activity,source,explain,mr,hi,examples,mistake,rest.join('\n'),spoken);
}
compact('yes-no','Questions and negatives',1,'Questions and Modal Verbs','follow-up','Tense worksheet transformations, pp. 24–70',`
If the sentence already has a helping verb, invert it for a yes/no question or put not after it for a negative. Otherwise use do, does or did and the base verb. With be, invert be directly.
प्रश्नात सहाय्यक क्रियापद कर्त्याआधी आणा. नकारासाठी त्यानंतर not वापरा.
सवाल में सहायक क्रिया कर्ता से पहले और नकार में उसके बाद not लगाएँ।
Did you check the logs?|I did not check the logs.|Are the logs ready?
Do you are ready? → Are you ready?
Make a question: You tested the app.|Did you test the app|Did carries past tense.
Make a negative: She knows the link.|She does not know the link~She doesn't know the link|Does takes the base form.
___ your teammates online?|Are/Do/Does|Invert be with the subject.
Correct: Did you sent it?|Did you send it|Use the base verb after did.
They are available. Make it negative.|They are not available~They aren't available~They're not available|Not follows are.
___ the team finished the test?|Has/Does/Is|Finished is a past participle in this present perfect question.
Turn into a question: You will share the results.|Will you share the results|Move will before you.
Check two details with a mentor using yes/no questions.|Did you receive my report? Are the results clear?
`);
compact('wh','WH-Questions',1,'Questions and Modal Verbs','ask','WH-Question Worksheet, pp. 71–75',`
Choose the question word for the missing information. Use question word + helper + subject + main verb. When who or what is itself the subject, you usually do not need do-support.
कारणासाठी why, वेळेसाठी when आणि पद्धतीसाठी how वापरा.
कारण के लिए why, समय के लिए when और तरीका पूछने के लिए how लगाएँ।
What did you build? (object)|Who built the dashboard? (subject)|How did you measure the result? (method)
What you did? → What did you do?
Ask for the reason: ___ did the report fail?|Why/When/Where|Why asks for a reason.
Ask for a place: ___ did you test it?|Where/When/Who|Where asks for a location.
Ask for a method: ___ did you verify the result?|How/Who/When|How asks about the method.
Order: you / when / start / did.|When did you start|Place did before the subject.
Correct: How did you done that?|How did you do that|Use the base verb after did.
Which asks about the person who sent the link?|Who sent the link?/When did they send the link?/Who did you send the link to?|As subject, who can be followed directly by sent.
Ask for a duration: ___ have you been testing it?|How long/How many/What time|How long asks about duration.
Ask a recruiter two questions about the team’s work.|How does the team review code? What would I work on in my first month?
`);
compact('modals','Modal verbs',1,'Questions and Modal Verbs','request','Modal Verbs worksheet, pp. 76–81',`
Use a central modal such as can, could, may, might, must or should with a base verb. Distinguish ability, possibility, advice and rules. Must not means forbidden; do not have to means optional.
सहाय्यक modal नंतर मूळ क्रियापद वापरा. must not म्हणजे मनाई.
Modal के बाद मूल क्रिया लगाएँ। must not का अर्थ मनाही है।
I can test the app. (ability)|The fix might work. (possibility)|You must not send passwords by email. (prohibition)
She can to present. → She can present.
Which is advice?|You should restart it./You can restart it./You must restart it.|Should suggests a good course of action.
Which means optional?|You do not have to attend./You must not attend./You must attend.|Do not have to removes obligation.
Correct: You must to sign in.|You must sign in|Use the base verb after must.
Which is a polite request?|Could you share the link?/You must give me the link./I might share it.|Could you softens the request.
Which signals uncertainty?|It might rain./It must stop./It can run.|Might expresses possibility here.
Rewrite with can: I am able to read logs.|I can read logs|Can expresses ability.
Which states a prohibition?|You must not share the file./You should share the file./You do not have to share the file.|Must not bans the action.
Ask for permission and offer help.|May I join the call? I can take notes if that helps.
`);
compact('compare','Comparatives and superlatives',1,'Fundamentals','compare-tools','Adjective Worksheet, pp. 7–9',`
Compare two items with a comparative and than. Use a superlative for the highest or lowest degree in a group. Short adjectives often take -er and -est; many longer ones use more and most.
दोन गोष्टींच्या तुलनेसाठी than वापरा. गटात सर्वोच्च गुणासाठी the वापरा.
दो चीज़ों की तुलना में than और समूह में सबसे ऊँचे गुण के लिए the लगाएँ।
This board is lighter than that one.|This is the most reliable option.|The second model performed better. (good or well → better)
This is more cheaper. → This is cheaper.
The new sensor is ___ than the old one.|lighter/lightest|Than introduces the second item.
It is the ___ of all three.|fastest/faster|Use a superlative across the group.
Comparative of good?|better/gooder/best|Better is irregular.
Correct: This is more simpler.|This is simpler|Use just one comparative marker.
Choose: most useful / usefulest.|most useful/usefulest|Use most with useful.
Complete with a connector: A is cheaper ___ B.|than/then|Than follows the comparative.
Same accuracy: A is ___ accurate as B.|as/more/most|Use as … as for equal degree.
Compare two tools and recommend one.|Tool A is easier to set up than B. I would use A for a short demo.
`);
compact('voice','Active and passive voice',1,'Active/Passive Voice','test-results','Active and Passive Voice Worksheet, pp. 82–87',`
Use active voice to show who acted. Use passive voice when the result matters more or the doer is unknown. Make the object the new subject, keep the tense on be, and use a past participle.
कृती करणाऱ्यावर भर असल्यास active, परिणामावर भर असल्यास passive वापरा.
काम करने वाले पर ज़ोर हो तो active और परिणाम पर ज़ोर हो तो passive लगाएँ।
I fixed the bug. (active)|The bug was fixed this morning. (past passive)|The records have been backed up. (perfect passive)
The report was write yesterday. → The report was written yesterday.
Identify: The lab was opened at eight.|passive/active|The subject receives the action.
Identify: Our team opened the lab.|active/passive|The subject performs the action.
Make passive, omitting the doer: We tested the sensor.|The sensor was tested|Use was + past participle.
Make active: The form was checked by Kavya.|Kavya checked the form|The phrase after by becomes the active subject.
Fill in: The report will ___ sent today.|be/been/is|After will use be.
Choose the present passive.|The rooms are cleaned daily./The rooms were cleaned daily.|Are preserves present tense.
Correct: The file was send by email.|The file was sent by email|Sent is the past participle.
Report a result, then claim your contribution in active voice.|The form was tested on three devices. I designed the mobile layout.
`);
compact('reported','Reported speech',1,'Fundamentals','handoff','',`
Report what someone said or asked. Adjust pronouns and time words to match your viewpoint. After a past reporting verb, backshift is common for a past report; a fact still true can keep present tense. Indirect questions use statement order.
दुसऱ्याचे बोलणे सांगताना सर्वनाम आणि वेळ संदर्भानुसार बदला.
किसी की बात बताते समय संदर्भ के अनुसार सर्वनाम और समय बदलें।
She said that she was ready.|He asked whether I had tested it.|Priya says the lab opens at nine.
She asked where was the file. → She asked where the file was.
Past report: Riya said “I am busy.” Riya said that ___ busy then.|she was/I was/she will be|I becomes she; use was for the past state here.
Complete: He asked ___ I was ready.|whether~if/that/who|Use whether or if for a yes/no question.
Correct: She asked when was the call.|She asked when the call was|Indirect questions use statement order.
Past report with backshift: “I have sent it.” She said she ___ it.|had sent/has send/will send|Present perfect usually shifts to past perfect.
Choose the natural pattern.|She told me that the call was cancelled./She told that the call was cancelled.|Told normally needs an object here.
Report “Please wait” using asked us.|She asked us to wait~He asked us to wait~They asked us to wait|Report requests with asked + object + to.
Report “Do not call” using told me.|She told me not to call~He told me not to call~They told me not to call|Put not before to in a reported prohibition.
Summarize a mentor’s feedback for a teammate.|She said our results were clear and asked whether we could shorten the slides.
`);
compact('conditionals','Conditionals',1,'Fundamentals','failure','',`
Use if + present and will for a likely future condition. For a hypothetical present or future situation, use if + past and would. For an imagined change to the past, use if + had + participle and would have + participle.
शक्य अटीसाठी if + वर्तमान, काल्पनिक परिस्थितीसाठी if + भूतकाळ वापरा.
संभव शर्त के लिए if + वर्तमान और कल्पना के लिए if + भूतकाल लगाएँ।
If the server fails, we will switch to a backup.|If I had a spare sensor, I would replace it.|If we had tested earlier, we would have found the issue.
If it will rain, we will stay inside. → If it rains, we will stay inside.
Likely: If they call, I ___ answer.|will/would have|Will fits an open future condition.
Hypothetical: If I had time tomorrow, I ___ join you.|would/will have|Would fits the imagined condition.
Past regret: If we had checked, we ___ have caught the bug.|would/will|Use would have for an imagined past outcome.
Correct: If it will fail, we will restart it.|If it fails, we will restart it~We will restart it if it fails|Use simple present in this open if-clause.
Choose a general fact.|If metal gets hot enough, it expands./If metal had expanded, it would have broken.|Present plus present expresses a general outcome.
Complete: I’ll attend ___ the call is cancelled.|unless/because|Unless means except if.
Choose the past reference.|If I had known, I would have called./If I knew, I would call.|Had known and would have called look back at a counterfactual past.
Describe one contingency for your next demo.|If the network goes down, I will use a local recording of the demo.
`);
compact('clauses','Relative clauses and linking words',1,'Fundamentals','story','',`
Use who for people and which or that for things in defining relative clauses. Set off extra information with commas and use who or which there. Use linking words to make sequences, contrasts and results easy to follow.
who व्यक्तीसाठी आणि which वस्तूसाठी वापरा. पूरक माहिती स्वल्पविरामांत द्या.
व्यक्ति के लिए who और वस्तु के लिए which लगाएँ। अतिरिक्त सूचना को अल्पविराम से अलग करें।
The student who led the test wrote the report.|The lab, which opened last year, is downstairs.|First we gathered data. Then we tested a solution.
Our only lab, that opened last year, is small. → Our only lab, which opened last year, is small.
The engineer ___ explained the test was helpful.|who~that/which|Use who or that for a person in a defining clause.
The only lab, ___ opened in July, is full.|which/that|Non-defining clauses can use which for things.
That is the room ___ we met.|where/when|Where refers to a place.
Use commas for extra information: Riya who leads the only team speaks next.|Riya, who leads the only team, speaks next|The clause adds information about a known person.
Choose the contrast marker.|however/therefore/first|However signals a contrast.
Choose the result marker.|therefore/however/meanwhile|Therefore states a consequence.
What is a logical last step?|Finally, we checked the result./First, we checked the result./Meanwhile, we checked the result.|Finally indicates the last step.
Tell a two-step story with a relative clause.|We borrowed a sensor that measures temperature. Then we calibrated it.
`);
compact('clarity','Clear and concise sentences',2,'Workplace Language','status','',`
Lead with your main point. Name the actor and choose a specific verb. Use a number only when it adds useful context and you can support it.
मुख्य मुद्दा आधी सांगा. नेमके क्रियापद आणि आवश्यक तपशील वापरा.
पहले मुख्य बात कहें। सटीक क्रिया और ज़रूरी जानकारी दें।
I fixed two login errors today.|We need your approval by 4 p.m.|The upload failed because the file was over 10 MB.
The checking of the app was done by me. → I checked the app.
Shortest natural rewrite: at this point in time.|now/currently at this point|Now communicates the same time.
Choose the specific action.|I tested three browsers./I did some testing.|Give a concrete object and scope.
Best opening for a delay update?|The demo will start 15 minutes late./I have multiple relevant things to say.|Start with the point that affects the listener.
Rewrite with one verb: make a decision.|decide|One verb conveys the same action.
Best rewrite: due to the fact that.|because/so that/however|Because names the reason economically.
Which includes evidence?|Two of ten tests failed./The test was very bad.|A count describes the extent.
Choose the action request.|Please review page two by noon./Please look into everything.|A specific action and deadline are easier to follow.
Give a two-sentence update with status and next step.|The install works on two devices. I will check the third by 4 p.m.
`);
compact('register','Professional and informal register',2,'Workplace Language','email','',`
Choose language for the relationship, channel and stakes. A chat with a teammate can be relaxed. A recruiter email benefits from a greeting, specific request and sign-off. Contractions often sound natural in speech.
श्रोता आणि माध्यम लक्षात घेऊन औपचारिकता निवडा.
श्रोता और माध्यम के अनुसार भाषा की औपचारिकता चुनें।
Hi Kavya, can you check this build? (teammate)|Dear Ms Rao, thank you for meeting with me today. (recruiter)|I’d be happy to explain my role. (spoken interview)
Hey bro, tell me the result ASAP. → Hello, could you let me know when the results will be available?
Choose a recruiter greeting when you know their name.|Dear Ms Rao,/Hey buddy,/Yo!|A greeting with their title and name is suitable for formal email.
Which sounds natural in a friendly team chat?|Thanks for the heads-up!/Kindly be informed of my gratitude./I hereby acknowledge your correspondence.|A short thanks fits familiar colleagues.
Which states the email subject clearly?|Follow-up on the analyst interview/Hello/Important!!!!|State purpose and context.
Choose the natural spoken interview phrase.|I’d be happy to explain./I hereby explain immediately./Yo, listen up.|A contraction can still be professional in conversation.
Choose a professional closing.|Best regards,/Bye lol,/Reply now.|Best regards is a standard sign-off.
Rewrite ASAP when the deadline is noon.|by noon~before noon|A clear deadline is more informative.
Choose the plain rewrite of “Please revert back to me.”|Please let me know./Please reverse yourself./Please return back.|Let me know makes the requested reply clear.
Draft a two-line follow-up to a named interviewer.|Dear Ms Rao, thank you for discussing the analyst role with me. Could you let me know when you expect to share the next steps?
`);
compact('politeness','Polite requests and clarification',2,'Questions and Modal Verbs','request','Modal Verbs Theory, pp. 76–81',`
Use could you or would you for a request. State the action and deadline, and add a brief reason if the request needs context. For clarification, paraphrase and invite correction.
विनंतीत could you वापरा. काम आणि वेळ स्पष्ट करा.
अनुरोध में could you लगाएँ। काम और समय साफ़ बताएँ।
Could you review the report by Friday?|May I confirm which file you need?|Do you mean the original figures or the revised ones?
Give me your notes now. → Could you share your notes before the review?
Choose a polite request.|Could you send the link by noon?/Send link now./You should have sent it.|Could you asks courteously and names the deadline.
Choose a request for permission.|May I record the meeting?/Could you record the meeting?/You might record the meeting.|May I asks permission to act.
Which clarifies a misunderstanding?|Do you mean Sheet 1 or Sheet 2?/You are confusing./Never mind.|Two options make the ambiguity explicit.
Complete: Would you mind ___ the link?|sharing/share/to share|Use an -ing form after would you mind.
Choose the useful follow-up.|Could you confirm the time zone as well?/Why are you so vague?/OK whatever.|Ask for the specific detail you need.
Reorder: you / repeat / could / the last point.|Could you repeat the last point|Use modal + subject + base verb.
Choose a brief reason.|Could you send it today? The panel meets tomorrow./Send it, because I said so./I will tell you later.|The reason places the request in context.
Request a reschedule and propose an alternative.|Could we move the call to Thursday? I have a lab exam on Wednesday.
`);
compact('confusing','Commonly confused words',2,'Workplace Language','clarify','Pronoun and Word Forms worksheets, pp. 4–6, 88–89',`
Check the job a word does in context. Advice is a noun and advise is a verb. Affect is usually a verb meaning influence; effect is often a noun meaning result. Their marks ownership, there marks place or existence, and they’re means they are.
शब्द नाम आहे की क्रियापद हे संदर्भातून तपासा.
संदर्भ से पहचानें कि शब्द संज्ञा है या क्रिया।
Thank you for the advice.|The delay affected our launch.|Their mentor said they’re waiting over there.
Can you advice me? → Can you advise me?
The mentor gave me useful ___.|advice/advise|Give takes a noun as its object.
Please ___ me on next steps.|advise/advice|Use a verb after please here.
The delay had an ___ on attendance.|effect/affect|An introduces the noun effect.
The result may ___ our plan.|affect/effect|Affect means influence here.
The students left ___ notebooks here.|their/there/they’re|Their shows ownership.
___ working on the slides now.|They’re/There/Their|They’re expands to they are.
Choose: Could I ___ your charger for a minute?|borrow/lend|The person receiving it borrows.
Explain a change and its effect to a teammate.|The revised schedule affected our testing time. Its main effect was a later review.
`);
compact('collocations','Professional collocations',2,'Workplace Language','metrics','',`
Collocations are words that naturally go together. Learn them as chunks and use them to say precisely what you did. Common placement examples include meet a deadline, take responsibility and deliver a presentation.
नैसर्गिकरीत्या एकत्र येणारे शब्द जोडीत शिका.
स्वाभाविक रूप से साथ आने वाले शब्दों को जोड़ी में सीखें।
We met the deadline.|I took responsibility for testing.|She raised a concern during the review.
We did a decision. → We made a decision.
___ a deadline.|meet/do/carry|Meet a deadline means finish by the agreed time.
___ a presentation.|deliver/do up/find|Deliver means give a presentation.
___ responsibility.|take/do/make|Take responsibility is a standard phrase.
___ progress.|make/do/hold|Make progress means move forward.
___ a concern.|raise/grow/build|Raise a concern means bring it up for discussion.
___ a test in the engineering lab.|run/give away/bring over|Run a test means perform it.
Correct: I did a mistake.|I made a mistake|Make a mistake is a common collocation.
Describe two contributions using common collocations.|I ran usability tests and raised a concern about the sign-up form.
`);
compact('phrasal','Phrasal verbs at work',2,'Workplace Language','progress-call','',`
A phrasal verb combines a verb with one or more particles. Learn the meaning in a sentence. For separable verbs like set up, put a pronoun between the verb and particle: set it up.
क्रियापद आणि त्यानंतरचा शब्द मिळून नवीन अर्थ तयार करतात.
क्रिया और उसके साथ का शब्द मिलकर नया अर्थ देते हैं।
I’ll look into the issue. (investigate)|We carried out the test. (performed it)|I set it up yesterday. (arranged it)
I set up it yesterday. → I set it up yesterday.
Look into means ___.|investigate/ignore/reschedule|Look into an issue means investigate it.
We will ___ with the recruiter tomorrow.|follow up/fall through/take apart|Follow up means make contact after an earlier interaction.
Place it in the right position.|Set it up./Set up it.|Place a pronoun between set and up.
___ the test means perform the test.|carry out/put off/give up|Carry out means perform a task.
Put off the meeting means ___.|postpone it/start it/attend it|Put off means delay.
Choose a rewrite for “find out what failed.”|discover what failed/stop what failed/repeat what failed|Find out means discover information.
Fill in: Could you ___ the call? I can’t hear the audio.|turn up/turn in/turn down|Turn up means increase the volume.
Tell a colleague you will investigate and respond.|I’ll look into the issue and follow up tomorrow.
`);
compact('idioms','Idioms in context',2,'Workplace Language','campus-club','Idioms & Phrases, pp. 90–93',`
An idiom means more than the literal words. Use common idioms only where they fit your listener and tone. In interviews, a plain-English description can make your achievement easier to understand.
वाक्प्रचाराचा अर्थ नेहमी शब्दशः नसतो. श्रोत्याला स्पष्ट होईल असे शब्द वापरा.
मुहावरे का अर्थ हमेशा शब्दशः नहीं होता। श्रोता के लिए साफ़ भाषा चुनें।
I asked a light question to break the ice. (ease tension)|Two teams are in the same boat. (share a problem)|The venue is still up in the air. (undecided)
The target is a piece of cake. → We can meet the target with the current tools. Avoid sounding dismissive in a formal risk discussion.
Break the ice means ___.|make people comfortable/leave a meeting/end a project|It describes easing initial tension.
Cut corners suggests ___.|skipping work at the expense of quality/improving a test/buying a tool|It implies a quality compromise.
Which means undecided?|up in the air/in the same boat/under the weather|Up in the air describes plans that are unsettled.
Go the extra mile means ___.|make extra effort/travel to an office/work less|The distance is figurative.
Which is a formal rewrite of “I hit the books”?|I studied for the assessment./I damaged the books./I issued a report.|Use a plain action to clarify.
Use an idiom for facing the same difficulty.|in the same boat/burn bridges/throw in the towel|In the same boat means sharing a difficulty.
What is a neutral rewrite for “an arm and a leg”?|very expensive/under pressure/almost free|The idiom refers to high cost.
Explain a shared difficulty in plain English and optionally use an idiom.|Both teams are in the same boat. Neither has access to the test device today.
`);
compact('disagree','Agreement and respectful disagreement',2,'Workplace Language','gd-points','',`
Acknowledge the point before adding a different view. Name the part you agree with or the assumption you question. Support your response with a reason and invite the other person to clarify.
मतभेद सांगण्याआधी समोरच्याचा मुद्दा नेमका सांगा आणि कारण द्या.
असहमति से पहले सामने वाले की बात पहचानें और अपना कारण दें।
I agree that time is limited.|I see your point about cost, but reliability matters too.|Could you clarify how you estimated the cost?
You’re wrong. → I see the cost benefit, but I’m concerned about support after launch.
Which acknowledges a specific claim?|I agree that the deadline is tight./Okay, whatever./You are completely wrong.|It identifies what you accept.
Which introduces a qualification?|I agree up to a point./I agree with every word./I have no view.|Up to a point signals partial agreement.
Which offers a reason?|A pilot would help because our estimate is uncertain./A pilot would help, trust me./A pilot sounds nice.|Because introduces the reason.
Complete: I see your point, ___ I have a concern.|but/because/so|But contrasts the two ideas.
Which requests evidence respectfully?|Could you share what the estimate is based on?/Prove it now./That’s made up.|Ask about the evidence directly.
Which builds on a point?|To build on that, we could test it with one class./Stop talking about classes./I reject it all.|It extends the idea with a specific action.
Which summarizes a disagreement fairly?|We agree on the goal, but differ on the timeline./Everyone agreed with me./They had no reason.|Separate the shared goal from the disputed point.
Respond to someone who wants to skip the pilot.|I agree that time is tight, but a one-day pilot could catch problems before launch.
`);
compact('verb-forms','Verb forms and irregular verbs',1,'Tenses','project','Verbs, pp. 13–17',`
Choose the base form after modal verbs and did. Use the past form for finished events and the past participle with have, has or had. Some common verbs change in different ways, so learn them in three-part groups.
did आणि modal नंतर मूळ रूप वापरा. have नंतर क्रियापदाचे तिसरे रूप वापरा.
did और modal के बाद मूल रूप लगाएँ। have के बाद तीसरा रूप लगाएँ।
We wrote the report yesterday. (write → wrote)|We have written two reports. (write → written)|The team built a prototype. It has built another. (build → built → built)
We have went to the lab. → We have gone to the lab.
What is the simple past form of bring?|brought/bringed/brung|Bring becomes brought.
What is the past participle of choose?|chosen/chose/choosed|The three forms are choose, chose, chosen.
I ___ the instructions yesterday. (write)|wrote/written/write|Yesterday signals a finished event.
We have ___ the schedule. (see)|seen/saw/see|Have takes the past participle.
The interviewer ___ that the role involves testing. (say)|said/sayed/saying|Say has the past form said.
Correct: Did she took the cable?|Did she take the cable|Did takes the base form.
Give the two missing forms: mean → ___ → ___.|meant, meant~meant meant|The past form and past participle are both meant.
Describe a project using an irregular past verb and a past participle.|I wrote the instructions last week. I have since written a shorter version for beginners.
`);
export const grammar = lessons;
export const findLesson = (id:string) => grammar.find(l=>l.id===id);
export function normalize(s:string) {
  return s.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
}
export const correct = (q:Question, answer:string) => q.answers.some(value=>normalize(value)===normalize(answer));
