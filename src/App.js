import { useState, useEffect, useRef } from "react";
import { PROFESSIONALS } from "./data/professionals";
import { C, sevColor, sevIcon, waUrl, ts } from "./lib/helpers";
import { checkDrug } from "./lib/checkDrug";

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// CONFIGURATION â€” Edit this to add/remove pharmacists and doctors
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const PAYSTACK_KEY = process.env.REACT_APP_PAYSTACK_PUBLIC_KEY || "";

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// DRUG INTERACTION DATABASE â€” 150+ combinations
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const DB = {
  "metronidazole|alcohol":       {s:"Severe",   e:"Causes severe disulfiram-like reaction â€” violent nausea, vomiting, flushing, rapid heartbeat. Very common in Nigeria.",       a:"Avoid ALL alcohol (beer, stout, palm wine, ogogoro) during treatment AND 48 hours after last dose."},
  "flagyl|alcohol":              {s:"Severe",   e:"Flagyl is Metronidazole. Causes severe reaction with alcohol.",                                                                a:"Avoid ALL alcohol during Flagyl treatment and 48 hours after."},
  "metformin|alcohol":           {s:"Severe",   e:"Greatly increases risk of lactic acidosis â€” dangerous and potentially fatal.",                                                 a:"Avoid alcohol completely while on Metformin."},
  "warfarin|aspirin":            {s:"Severe",   e:"Both thin the blood. Combined greatly increases internal bleeding risk.",                                                       a:"Do NOT combine without specialist supervision. Refer to doctor immediately."},
  "warfarin|ibuprofen":          {s:"Severe",   e:"NSAIDs raise Warfarin levels and GI bleeding risk significantly.",                                                             a:"Avoid. Use Paracetamol instead. Monitor INR."},
  "warfarin|diclofenac":         {s:"Severe",   e:"Diclofenac greatly increases Warfarin effect and GI bleeding risk.",                                                           a:"Avoid. Use Paracetamol instead. Monitor INR."},
  "warfarin|metronidazole":      {s:"Severe",   e:"Metronidazole significantly potentiates Warfarin â€” major bleeding risk.",                                                      a:"Avoid. If essential, reduce Warfarin dose and monitor INR very closely."},
  "warfarin|cotrimoxazole":      {s:"Severe",   e:"Septrin dramatically potentiates Warfarin â€” drastically increases bleeding risk.",                                             a:"Avoid. If essential, reduce Warfarin and monitor INR closely."},
  "warfarin|erythromycin":       {s:"Severe",   e:"Erythromycin increases Warfarin levels significantly.",                                                                        a:"Avoid. Use alternative antibiotic. Monitor INR."},
  "warfarin|garlic":             {s:"Severe",   e:"High-dose garlic supplements significantly increase Warfarin effect â€” serious bleeding risk.",                                 a:"Avoid garlic supplements with Warfarin. Cooking amounts generally safe."},
  "rifampicin|oral contraceptive":{s:"Severe",  e:"Rifampicin reduces contraceptive effectiveness by up to 80% â€” very high unintended pregnancy risk during TB treatment.",       a:"Use condoms or injectable contraception throughout TB treatment and 4 weeks after."},
  "carbamazepine|oral contraceptive":{s:"Severe",e:"Carbamazepine reduces contraceptive effectiveness â€” risk of unintended pregnancy.",                                           a:"Use additional contraception. Inform prescriber."},
  "diazepam|alcohol":            {s:"Severe",   e:"Both suppress the CNS. Risk of respiratory failure, coma, and death.",                                                         a:"Never combine. Counsel patient urgently."},
  "alprazolam|alcohol":          {s:"Severe",   e:"Benzodiazepine + alcohol â€” dangerous CNS depression.",                                                                         a:"Never combine."},
  "tramadol|alcohol":            {s:"Severe",   e:"Combined CNS depression â€” breathing failure, coma, death.",                                                                    a:"Never combine."},
  "tramadol|ssri":               {s:"Severe",   e:"Risk of serotonin syndrome â€” agitation, rapid heart rate, muscle twitching. Can be fatal.",                                   a:"Avoid. Refer to doctor urgently."},
  "tramadol|sertraline":         {s:"Severe",   e:"Risk of serotonin syndrome â€” potentially fatal.",                                                                              a:"Avoid. Refer to doctor."},
  "tramadol|fluoxetine":         {s:"Severe",   e:"Risk of serotonin syndrome â€” potentially fatal.",                                                                              a:"Avoid. Refer to doctor."},
  "tramadol|amitriptyline":      {s:"Severe",   e:"Risk of serotonin syndrome and seizures.",                                                                                     a:"Avoid. Refer to doctor."},
  "tramadol|codeine":            {s:"Severe",   e:"Both are opioids. Greatly increases respiratory depression risk.",                                                              a:"Never combine. Use one opioid only."},
  "morphine|alcohol":            {s:"Severe",   e:"Combined CNS and respiratory depression â€” risk of death.",                                                                     a:"Never combine."},
  "codeine|alcohol":             {s:"Severe",   e:"Enhanced CNS depression â€” risk of breathing failure.",                                                                         a:"Avoid alcohol with any opioid."},
  "phenobarbitone|alcohol":      {s:"Severe",   e:"Both are CNS depressants. Enhanced sedation and respiratory depression.",                                                      a:"Never combine."},
  "sodium valproate|alcohol":    {s:"Severe",   e:"Alcohol increases valproate toxicity and worsens seizure control.",                                                            a:"Avoid alcohol completely."},
  "digoxin|furosemide":          {s:"Severe",   e:"Furosemide causes potassium loss which increases digoxin toxicity â€” risk of fatal heart arrhythmia.",                         a:"Monitor potassium and digoxin levels regularly."},
  "propranolol|verapamil":       {s:"Severe",   e:"Combined beta-blocker and calcium channel blocker â€” high risk of heart block.",                                                a:"Avoid. Refer to cardiologist."},
  "sildenafil|nitrate":          {s:"Severe",   e:"Sildenafil (Viagra) + nitrates cause dangerous drop in blood pressure â€” can be fatal.",                                       a:"Never combine. Absolutely contraindicated."},
  "furosemide|gentamicin":       {s:"Severe",   e:"Both are ototoxic and nephrotoxic. Combined greatly increases kidney and hearing damage risk.",                                a:"Avoid. If essential, monitor kidney function and hearing."},
  "insulin|herbal mixture":      {s:"Moderate", e:"Nigerian herbal mixtures (agbo) may unpredictably affect blood sugar, complicating insulin management.",                       a:"Avoid herbal mixtures during insulin therapy. Monitor blood sugar closely."},
  "metformin|herbal mixture":    {s:"Moderate", e:"Agbo and similar mixtures may affect blood sugar control unpredictably.",                                                      a:"Avoid agbo with Metformin. Inform doctor of all herbal use."},
  "ciprofloxacin|antacid":       {s:"Moderate", e:"Antacids reduce Ciprofloxacin absorption by up to 90% â€” antibiotic becomes ineffective.",                                     a:"Take Ciprofloxacin at least 2 hours before or 6 hours after any antacid."},
  "ciprofloxacin|iron":          {s:"Moderate", e:"Iron reduces Ciprofloxacin absorption significantly.",                                                                         a:"Separate by at least 2 hours."},
  "doxycycline|antacid":         {s:"Moderate", e:"Antacids, iron, and dairy reduce Doxycycline absorption significantly.",                                                       a:"Take Doxycycline 2 hours before or 6 hours after antacids or iron."},
  "doxycycline|iron":            {s:"Moderate", e:"Iron reduces Doxycycline absorption by up to 80%.",                                                                            a:"Separate by at least 2 hours."},
  "amlodipine|simvastatin":      {s:"Moderate", e:"Amlodipine raises Simvastatin levels â€” increases risk of muscle damage.",                                                      a:"Limit Simvastatin to 20mg/day. Consider switching to Atorvastatin."},
  "aspirin|ibuprofen":           {s:"Moderate", e:"Both NSAIDs. Increases GI bleeding risk. Ibuprofen may block aspirin's cardioprotective effect.",                             a:"Avoid combining. If needed, take aspirin 30 mins before Ibuprofen."},
  "aspirin|diclofenac":          {s:"Moderate", e:"Both NSAIDs â€” increased GI bleeding risk.",                                                                                    a:"Avoid combining."},
  "ibuprofen|lisinopril":        {s:"Moderate", e:"NSAIDs reduce effectiveness of ACE inhibitors and can worsen kidney function.",                                                a:"Avoid regular NSAID use. Use Paracetamol for pain."},
  "ibuprofen|furosemide":        {s:"Moderate", e:"NSAIDs reduce effectiveness of diuretics and can worsen kidney function.",                                                     a:"Avoid regular NSAID use."},
  "chloroquine|antacid":         {s:"Moderate", e:"Antacids reduce Chloroquine absorption â€” less effective malaria treatment.",                                                   a:"Separate doses by at least 4 hours."},
  "lisinopril|potassium":        {s:"Moderate", e:"ACE inhibitors raise blood potassium. Adding supplements risks dangerous hyperkalaemia.",                                      a:"Avoid potassium supplements unless prescribed. Monitor potassium levels."},
  "spironolactone|potassium":    {s:"Moderate", e:"Spironolactone retains potassium. Adding supplements risks dangerous hyperkalaemia.",                                          a:"Avoid potassium supplements. Monitor potassium regularly."},
  "nifedipine|grapefruit":       {s:"Moderate", e:"Grapefruit juice significantly increases Nifedipine levels â€” exaggerated blood pressure drop.",                               a:"Avoid grapefruit juice with Nifedipine."},
  "simvastatin|grapefruit":      {s:"Moderate", e:"Grapefruit juice greatly increases Simvastatin levels â€” risk of severe muscle damage.",                                       a:"Avoid grapefruit juice completely with Simvastatin."},
  "piriton|alcohol":             {s:"Moderate", e:"Chlorphenamine (Piriton) + alcohol causes excessive sedation and drowsiness.",                                                 a:"Avoid alcohol. Do not drive after taking Piriton."},
  "promethazine|alcohol":        {s:"Moderate", e:"Phenergan + alcohol causes dangerous sedation. Common mistake in Nigeria.",                                                    a:"Avoid alcohol. Do not drive. Avoid operating machinery."},
  "warfarin|turmeric":           {s:"Moderate", e:"High-dose turmeric supplements may increase Warfarin's anticoagulant effect.",                                                a:"Avoid turmeric supplements with Warfarin. Cooking amounts are safe."},
  "aspirin|garlic":              {s:"Moderate", e:"Both aspirin and garlic supplements thin the blood â€” combined bleeding risk.",                                                 a:"Avoid high-dose garlic supplements with aspirin."},
  "metformin|moringa oleifera":  {s:"Low",      e:"Moringa may have blood sugar-lowering properties that could enhance Metformin.",                                              a:"Monitor blood sugar closely. Inform your doctor."},
  "glibenclamide|alcohol":       {s:"Moderate", e:"Alcohol enhances hypoglycaemic effect and masks low blood sugar symptoms.",                                                    a:"Avoid alcohol. Eat regularly. Monitor blood sugar."},
  "rifampicin|metformin":        {s:"Moderate", e:"Rifampicin reduces Metformin effectiveness, leading to poorer blood sugar control.",                                          a:"Monitor blood sugar more closely during TB treatment."},
  "omeprazole|clopidogrel":      {s:"Moderate", e:"Omeprazole reduces effectiveness of Clopidogrel â€” increases stroke/heart attack risk.",                                       a:"Use Pantoprazole instead if GI protection needed with Clopidogrel."},
  "amoxicillin|metronidazole":   {s:"Low",      e:"Common combination for dental and gut infections. Generally well tolerated.",                                                  a:"Take with food. Avoid alcohol with metronidazole. Complete full course."},
  "flagyl|amoxicillin":          {s:"Low",      e:"Very common Nigerian antibiotic combination for mixed infections. Generally safe.",                                            a:"Take with food. Avoid alcohol. Complete course."},
  "flagyl|ciprofloxacin":        {s:"Low",      e:"Common combination for abdominal and pelvic infections. Generally safe short-term.",                                          a:"Take with food. Avoid alcohol with Flagyl."},
  "flagyl|doxycycline":          {s:"Low",      e:"Common for pelvic inflammatory disease and mixed infections.",                                                                 a:"Avoid alcohol with Flagyl. Take Doxycycline with food and water."},
  "paracetamol|ibuprofen":       {s:"Low",      e:"Can be safely combined short-term for pain and fever. Different mechanisms.",                                                  a:"Safe short-term. Avoid in liver/kidney disease."},
  "paracetamol|codeine":         {s:"Low",      e:"Co-codamol â€” recognised pain combination. Works synergistically.",                                                             a:"Safe at recommended doses. Risk of Codeine dependence long-term."},
  "paracetamol|vitamin c":       {s:"None",     e:"No significant interaction. Vitamin C may slightly increase Paracetamol absorption.",                                         a:"Safe combination."},
  "amlodipine|lisinopril":       {s:"None",     e:"Very common Nigerian antihypertensive combination. Safe and effective.",                                                       a:"Safe as prescribed. Monitor blood pressure and watch for ankle swelling."},
  "amlodipine|atorvastatin":     {s:"None",     e:"Common combination for hypertension + high cholesterol. No clinically significant interaction.",                               a:"Safe as prescribed. Monitor for muscle aches."},
  "hydrochlorothiazide|lisinopril":{s:"None",   e:"Common antihypertensive combination in Nigeria. Generally safe.",                                                              a:"Safe. Monitor blood pressure and potassium."},
  "metformin|glibenclamide":     {s:"None",     e:"Common Nigerian diabetes combination. Generally well tolerated.",                                                              a:"Safe. Monitor blood sugar. Watch for hypoglycaemia if meals skipped."},
  "artemether|lumefantrine":     {s:"None",     e:"Coartem â€” standard fixed-dose malaria treatment. Designed to be taken together.",                                             a:"Safe as prescribed. Always take with food."},
  "coartem|paracetamol":         {s:"None",     e:"Paracetamol commonly used with Coartem for fever during malaria treatment. Safe.",                                            a:"Safe. Standard Nigerian malaria management."},
  "ampicillin|cloxacillin":      {s:"None",     e:"Ampiclox â€” fixed combination designed to be taken together.",                                                                  a:"Safe as prescribed. Complete full course."},
  "amoxicillin|clavulanate":     {s:"None",     e:"Augmentin â€” fixed combination designed to be taken together.",                                                                 a:"Safe. Take with food to reduce GI upset."},
  "iron|folic acid":             {s:"None",     e:"Commonly prescribed together in pregnancy. Safe.",                                                                             a:"Safe. Take iron with vitamin C to improve absorption."},
  "vitamin c|iron":              {s:"None",     e:"Vitamin C significantly enhances iron absorption â€” beneficial combination.",                                                    a:"Take together for maximum iron absorption."},
  "calcium|vitamin d":           {s:"None",     e:"Classic combination â€” Vitamin D essential for calcium absorption. Beneficial.",                                                a:"Safe and recommended. Standard bone health combination."},
  "amlodipine|vernonia amygdalina":{s:"Low",    e:"Bitter leaf may have mild BP-lowering effects that could enhance amlodipine.",                                                a:"Monitor blood pressure. Generally safe in food amounts."},
};

function initPaystack({email,amount,name,onSuccess}){
  const s=document.createElement("script");
  s.src="https://js.paystack.co/v1/inline.js";
  s.onload=()=>{
    const h=window.PaystackPop.setup({
      key:PAYSTACK_KEY,email,amount:amount*100,currency:"NGN",
      metadata:{custom_fields:[{display_name:"Name",variable_name:"name",value:name}]},
      callback:(r)=>onSuccess(r),onClose:()=>{},
    });
    h.openIframe();
  };
  document.head.appendChild(s);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// SHARED UI COMPONENTS
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function Inp({label,placeholder,value,onChange,type="text"}){
  return(
    <div style={{marginBottom:12}}>
      {label&&<label style={{fontSize:13,color:C.muted,display:"block",marginBottom:4}}>{label}</label>}
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{width:"100%",padding:"10px 12px",fontSize:14,border:`1px solid ${C.border}`,
          borderRadius:8,outline:"none",background:C.gray,color:C.text,boxSizing:"border-box",fontFamily:"inherit"}}/>
    </div>
  );
}
function Txt({label,placeholder,value,onChange,rows=3}){
  return(
    <div style={{marginBottom:12}}>
      {label&&<label style={{fontSize:13,color:C.muted,display:"block",marginBottom:4}}>{label}</label>}
      <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={rows}
        style={{width:"100%",padding:"10px 12px",fontSize:14,border:`1px solid ${C.border}`,
          borderRadius:8,outline:"none",background:C.gray,resize:"vertical",color:C.text,
          boxSizing:"border-box",fontFamily:"inherit"}}/>
    </div>
  );
}
function Btn({label,onClick,disabled,full,color=C.blue}){
  return(
    <button onClick={onClick} disabled={disabled}
      style={{background:disabled?"#CBD5E1":color,color:"#fff",border:"none",borderRadius:10,
        padding:"11px 24px",fontSize:14,fontWeight:600,cursor:disabled?"not-allowed":"pointer",
        width:full?"100%":"auto",fontFamily:"inherit",transition:"all 0.15s"}}>
      {label}
    </button>
  );
}
function WABtn({href,label,color=C.green,icon="ðŸ“²"}){
  return(
    <a href={href} target="_blank" rel="noreferrer"
      style={{display:"inline-flex",alignItems:"center",gap:6,background:color,color:"#fff",
        fontWeight:600,fontSize:13,padding:"8px 18px",borderRadius:50,textDecoration:"none",
        marginTop:10,marginRight:8}}>
      {icon} {label}
    </a>
  );
}
function Card({children,style={}}){
  return(
    <div style={{background:C.white,borderRadius:14,border:`1px solid ${C.border}`,
      padding:"1.25rem 1.5rem",marginBottom:"1rem",...style}}>
      {children}
    </div>
  );
}
function STitle({children}){
  return <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",
    color:C.blue,marginBottom:12}}>{children}</div>;
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ADVERT BANNER
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function AdBanner(){
  const ads=[
    {name:"MCAIS",tagline:"Your trusted health technology partner in Nigeria. AI-powered healthcare tools.",
     wa:PROFESSIONALS[1]?.whatsapp||process.env.REACT_APP_ADVERT_CONTACT||"",label:"Official Partner",cta:"Contact MCAIS"},
    {name:"Advertise Here",tagline:"Reach thousands of Nigerian patients and pharmacists daily. â‚¦15,000/month.",
     wa:process.env.REACT_APP_ADVERT_CONTACT||"",label:"Sponsored",cta:"Book slot"},
  ];
  const [i,setI]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%ads.length),8000);return()=>clearInterval(t);},[ads.length]);
  const ad=ads[i];
  return(
    <div style={{background:C.lBlue,border:`1.5px solid ${C.blue}`,borderRadius:12,
      padding:"12px 16px",marginBottom:16,display:"flex",alignItems:"center",
      justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
      <div style={{display:"flex",alignItems:"center",gap:12,flex:1,minWidth:180}}>
        <div style={{width:40,height:40,borderRadius:10,background:C.blue,display:"flex",
          alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>ðŸ¥</div>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
            <span style={{fontSize:14,fontWeight:700,color:C.navy}}>{ad.name}</span>
            <span style={{background:C.blue,color:"#fff",fontSize:10,fontWeight:600,
              padding:"2px 8px",borderRadius:20}}>{ad.label}</span>
          </div>
          <div style={{fontSize:12,color:C.muted}}>{ad.tagline}</div>
        </div>
      </div>
      <div style={{flexShrink:0}}>
        <WABtn href={waUrl(ad.wa, ad.name==="Advertise Here"
          ? "Hello MCAIS, I am interested in advertising on Nigeria Drug Checker. Please send me details about the â‚¦15,000/month banner slot."
          : `Hello ${ad.name}, I saw your advert on Nigeria Drug Checker.`)}
          label={ad.cta} color={C.blue}/>
        <div style={{fontSize:10,color:"#94A3B8",textAlign:"right",marginTop:4}}>Sponsored Â· Advertise here</div>
      </div>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// PROFESSIONALS DIRECTORY
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function ProfCard({p,clientName,drug1,drug2,condition}){
  const msg=`Hello ${p.name},\n\nI am contacting you from Nigeria Drug Checker.\n\nClient: ${clientName||"Anonymous"}\nDrug 1: ${drug1||"N/A"}\nDrug 2: ${drug2||"N/A"}\nCondition: ${condition||"Not specified"}\n\nPlease advise.\n\nSent via Nigeria Drug Checker â€” MCAIS`;
  return(
    <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,
      padding:"1rem 1.25rem",display:"flex",alignItems:"center",justifyContent:"space-between",
      flexWrap:"wrap",gap:12,marginBottom:10}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:44,height:44,borderRadius:"50%",background:p.color,
          display:"flex",alignItems:"center",justifyContent:"center",
          color:"#fff",fontSize:18,fontWeight:700,flexShrink:0}}>{p.avatar}</div>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
            <span style={{fontSize:14,fontWeight:700,color:C.text}}>{p.name}</span>
            {p.verified&&<span style={{background:"#EFF6FF",color:C.blue,fontSize:10,
              fontWeight:600,padding:"1px 7px",borderRadius:20}}>âœ“ Verified</span>}
            <span style={{background:p.available?"#F0FDF4":"#F1F5F9",
              color:p.available?C.green:C.muted,fontSize:10,fontWeight:600,
              padding:"1px 7px",borderRadius:20}}>{p.available?"â— Online":"â—‹ Offline"}</span>
          </div>
          <div style={{fontSize:12,color:C.muted}}>{p.specialty}</div>
          <div style={{fontSize:11,color:C.muted,marginTop:2}}>
            ðŸ“ {p.location} Â· â­ {p.rating} ({p.reviews} reviews)
          </div>
        </div>
      </div>
      <WABtn href={waUrl(p.whatsapp,msg)}
        label={`Contact ${p.role==="doctor"?"Doctor":"Pharmacist"}`}
        color={p.color} icon={p.role==="doctor"?"ðŸ©º":"ðŸ’Š"}/>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// DRUG CHECKER TAB
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function DrugTab({user}){
  const[d1,setD1]=useState(""); const[d2,setD2]=useState("");
  const[cond,setCond]=useState(""); const[cname,setCname]=useState(user?.name||"");
  const[result,setResult]=useState(null); const[checked,setChecked]=useState(false);

  function check(){
    if(!d1.trim()||!d2.trim()) return;
    setResult(checkDrug(d1,d2,DB)); setChecked(true);
  }

  const col = result ? sevColor(result.s) : null;

  return(
    <div>
      <Card style={{borderTop:`3px solid ${C.blue}`}}>
        <STitle>Check drug interaction</STitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Drug 1" placeholder="e.g. Flagyl" value={d1} onChange={setD1}/>
          <Inp label="Drug 2" placeholder="e.g. Alcohol" value={d2} onChange={setD2}/>
        </div>
        <Inp label="Patient condition (optional)" placeholder="e.g. malaria, TB, pregnant" value={cond} onChange={setCond}/>
        <Inp label="Your name (optional)" placeholder="e.g. Emeka Obi" value={cname} onChange={setCname}/>
        <Btn label="Check interaction â†’" onClick={check} disabled={!d1.trim()||!d2.trim()} full/>
      </Card>

      {checked&&(
        <div style={{background:col?.bg||C.lBlue,border:`1px solid ${col?.border||C.blue}`,
          borderLeft:`4px solid ${col?.border||C.blue}`,borderRadius:"0 12px 12px 0",
          padding:"1rem 1.25rem",marginBottom:16}}>
          {result?(
            <>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <span style={{fontSize:18}}>{sevIcon(result.s)}</span>
                <span style={{fontWeight:700,fontSize:15,color:col.text}}>Severity: {result.s}</span>
                <span style={{background:col.badge,color:"#fff",fontSize:11,fontWeight:600,
                  padding:"2px 10px",borderRadius:20}}>Nigerian database</span>
              </div>
              <div style={{fontSize:14,color:col.text,lineHeight:1.7,marginBottom:8}}>
                <strong>Interaction:</strong><br/>{result.e}
              </div>
              <div style={{fontSize:14,color:col.text,lineHeight:1.7}}>
                <strong>Recommended action:</strong><br/>{result.a}
              </div>
            </>
          ):(
            <div style={{color:C.navy,fontSize:14}}>
              ðŸŸ¡ <strong>Not in database</strong> â€” <strong>{d1}</strong> + <strong>{d2}</strong> not found locally.
              Ask a professional below to verify.
            </div>
          )}

          <div style={{marginTop:16}}>
            <div style={{fontSize:12,color:C.muted,marginBottom:8,fontWeight:600}}>
              SEND TO A PROFESSIONAL:
            </div>
            {PROFESSIONALS.map(p=>(
              <ProfCard key={p.id} p={p} clientName={cname} drug1={d1} drug2={d2} condition={cond}/>
            ))}
          </div>
        </div>
      )}

      <Card>
        <STitle>Quick reference â€” common Nigerian drug combinations</STitle>
        {[
          {s:"None",     n:"Artemether + Lumefantrine (Coartem)", note:"Standard malaria treatment. Take with food."},
          {s:"Severe",   n:"Metronidazole (Flagyl) + Alcohol",    note:"Severe reaction. No alcohol during or 48hrs after."},
          {s:"Severe",   n:"Rifampicin + Oral Contraceptives",    note:"TB drug makes contraceptives fail. Use condoms."},
          {s:"Low",      n:"Paracetamol + Ibuprofen",             note:"Short-term OK. Avoid in liver/kidney disease."},
          {s:"Moderate", n:"Ciprofloxacin + Antacids",            note:"Antacids block absorption. Separate by 2+ hours."},
          {s:"Severe",   n:"Septrin (Cotrimoxazole) + Warfarin",  note:"Greatly increases bleeding risk. Avoid."},
          {s:"Severe",   n:"Tramadol + Alcohol",                  note:"Never combine. Risk of death."},
          {s:"Moderate", n:"Amlodipine + Simvastatin",            note:"Limit Simvastatin to 20mg/day."},
        ].map((c,i)=>{
          const col=sevColor(c.s);
          return(
            <div key={i} style={{padding:"8px 0",borderBottom:`1px solid ${C.border}`,
              display:"flex",alignItems:"flex-start",gap:10}}>
              <span style={{background:col.badge,color:"#fff",fontSize:10,fontWeight:600,
                padding:"2px 8px",borderRadius:20,flexShrink:0,marginTop:2}}>
                {c.s==="None"?"Safe":c.s}
              </span>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:C.text}}>{c.n}</div>
                <div style={{fontSize:12,color:C.muted}}>{c.note}</div>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// PROFESSIONALS TAB
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function ProfsTab(){
  const[filter,setFilter]=useState("all");
  const list = filter==="all" ? PROFESSIONALS
    : PROFESSIONALS.filter(p=>p.role===filter);

  return(
    <div>
      <Card style={{borderTop:`3px solid ${C.blue}`}}>
        <STitle>Our verified professionals</STitle>
        <p style={{fontSize:13,color:C.muted,marginBottom:16}}>
          All pharmacists and doctors are verified by MCAIS. Contact them directly on WhatsApp for advice.
        </p>
        <div style={{display:"flex",gap:8,marginBottom:16}}>
          {["all","pharmacist","doctor"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{
              padding:"7px 16px",fontSize:12,fontWeight:600,
              border:`1px solid ${filter===f?C.blue:C.border}`,
              borderRadius:20,background:filter===f?C.lBlue:C.white,
              color:filter===f?C.blue:C.muted,cursor:"pointer"}}>
              {f==="all"?"All":f==="pharmacist"?"ðŸ’Š Pharmacists":"ðŸ©º Doctors"}
            </button>
          ))}
        </div>
        {list.map(p=>(
          <div key={p.id} style={{background:C.gray,border:`1px solid ${C.border}`,
            borderRadius:12,padding:"1rem 1.25rem",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:12,flexWrap:"wrap"}}>
              <div style={{width:52,height:52,borderRadius:"50%",background:p.color,
                display:"flex",alignItems:"center",justifyContent:"center",
                color:"#fff",fontSize:22,fontWeight:700,flexShrink:0}}>{p.avatar}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4}}>
                  <span style={{fontSize:15,fontWeight:700,color:C.text}}>{p.name}</span>
                  {p.verified&&<span style={{background:C.lBlue,color:C.blue,fontSize:10,
                    fontWeight:600,padding:"2px 8px",borderRadius:20}}>âœ“ Verified by MCAIS</span>}
                  <span style={{background:p.role==="doctor"?C.lBlue:"#F0FDF4",
                    color:p.role==="doctor"?C.blue:C.green,fontSize:10,fontWeight:600,
                    padding:"2px 8px",borderRadius:20,textTransform:"capitalize"}}>
                    {p.role}
                  </span>
                </div>
                <div style={{fontSize:13,color:C.text,marginBottom:4}}>{p.specialty}</div>
                <div style={{fontSize:12,color:C.muted,marginBottom:8}}>
                  ðŸ“ {p.location} Â· â­ {p.rating}/5 ({p.reviews} reviews) Â·{" "}
                  <span style={{color:p.available?C.green:C.muted,fontWeight:600}}>
                    {p.available?"â— Available now":"â—‹ Currently offline"}
                  </span>
                </div>
                <WABtn
                  href={waUrl(p.whatsapp,`Hello ${p.name}, I have a question from Nigeria Drug Checker.`)}
                  label={`Contact ${p.name.split(" ")[0]}`}
                  color={p.color}
                  icon={p.role==="doctor"?"ðŸ©º":"ðŸ’Š"}/>
              </div>
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <STitle>Are you a pharmacist or doctor?</STitle>
        <p style={{fontSize:13,color:C.muted,marginBottom:12,lineHeight:1.6}}>
          Join Nigeria Drug Checker as a verified professional. Receive client drug enquiries directly on WhatsApp.
          Plans start at â‚¦2,000/month.
        </p>
        <WABtn
          href={waUrl(process.env.REACT_APP_ADVERT_CONTACT||"",
            "Hello MCAIS, I am a pharmacist/doctor and I want to join Nigeria Drug Checker as a verified professional.")}
          label="Apply to join â€” â‚¦2,000/month" color={C.blue} icon="âœ‰ï¸"/>
      </Card>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// AI HEALTH TAB â€” NigeriaHealthLLM (rule-based, no API cost)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

function PhotoTab({user}){
  const[name,setName]=useState(user?.name||"");
  const[phone,setPhone]=useState("");
  const[concern,setConcern]=useState("");
  const[file,setFile]=useState(null);
  const[preview,setPreview]=useState(null);
  const[recipient,setRecipient]=useState(PROFESSIONALS[0]?.id||1);
  const ref=useRef();

  function handleFile(e){
    const f=e.target.files[0]; if(!f) return;
    setFile(f);
    const r=new FileReader();
    r.onload=ev=>setPreview(ev.target.result);
    r.readAsDataURL(f);
  }

  function send(){
    const pro=PROFESSIONALS.find(p=>p.id===recipient)||PROFESSIONALS[0];
    const msg=`ðŸ’Š *DRUG PHOTO ENQUIRY â€” Nigeria Drug Checker*\nðŸ• ${ts()}\n\nðŸ‘¤ *Client:* ${name||"Anonymous"}\nðŸ“ž *Phone:* ${phone||"Not provided"}\n\nâ“ *Concern:*\n${concern}\n\nðŸ“¸ *Image:* ${file?.name}\n_(Please attach the photo in this chat)_\n\n_Sent via Nigeria Drug Checker â€” MCAIS_`;
    window.open(waUrl(pro.whatsapp,msg),"_blank");
  }

  return(
    <Card style={{borderTop:`3px solid ${C.blue}`}}>
      <STitle>Send drug photo to a professional</STitle>
      <p style={{fontSize:13,color:C.muted,marginBottom:16}}>
        Upload a photo of your drug pack or label. We'll send it to a verified professional on WhatsApp.
      </p>

      <div onClick={()=>ref.current.click()} style={{
        border:`2px dashed ${C.border}`,borderRadius:10,padding:"1.5rem",
        textAlign:"center",cursor:"pointer",
        background:preview?"transparent":C.gray,marginBottom:12}}>
        {preview
          ?<img src={preview} alt="Drug" style={{maxWidth:"100%",maxHeight:200,borderRadius:8}}/>
          :<><div style={{fontSize:28}}>ðŸ“·</div>
            <div style={{fontSize:14,fontWeight:600,color:C.text,marginTop:6}}>Click to upload drug image</div>
            <div style={{fontSize:12,color:C.muted,marginTop:2}}>JPG Â· PNG Â· WEBP</div></>
        }
        <input ref={ref} type="file" accept="image/*" onChange={handleFile} style={{display:"none"}}/>
      </div>

      <Inp label="Your name" placeholder="e.g. Chukwuemeka Eze" value={name} onChange={setName}/>
      <Inp label="Your phone (optional)" placeholder="e.g. 08012345678" value={phone} onChange={setPhone}/>
      <Txt label="Your question or concern" placeholder="e.g. Is this safe for my 4-year-old?" value={concern} onChange={setConcern} rows={3}/>

      <div style={{marginBottom:16}}>
        <label style={{fontSize:13,color:C.muted,display:"block",marginBottom:8}}>Send to:</label>
        {PROFESSIONALS.map(p=>(
          <div key={p.id} onClick={()=>setRecipient(p.id)}
            style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",
              border:`1.5px solid ${recipient===p.id?p.color:C.border}`,
              borderRadius:8,marginBottom:8,cursor:"pointer",
              background:recipient===p.id?"#F8FAFC":C.white}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:p.color,
              display:"flex",alignItems:"center",justifyContent:"center",
              color:"#fff",fontWeight:700,flexShrink:0}}>{p.avatar}</div>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:C.text}}>{p.name}</div>
              <div style={{fontSize:11,color:C.muted}}>{p.specialty.split("Â·")[0].trim()}</div>
            </div>
            {recipient===p.id&&<span style={{marginLeft:"auto",color:p.color,fontSize:18}}>âœ“</span>}
          </div>
        ))}
      </div>

      <Btn label="ðŸ“² Prepare WhatsApp message" onClick={send} disabled={!file||!concern.trim()} full/>
      {file&&concern.trim()&&
        <div style={{marginTop:8,fontSize:12,color:C.muted}}>
          âœ… After WhatsApp opens, tap ðŸ“Ž to also attach the drug photo.
        </div>}
    </Card>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// REVIEW TAB
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function ReviewTab({user}){
  const[name,setName]=useState(user?.name||"");
  const[rating,setRating]=useState(5);
  const[text,setText]=useState("");
  const[recipient,setRecipient]=useState(PROFESSIONALS[0]?.id||1);
  const[sent,setSent]=useState(false);

  function send(){
    const pro=PROFESSIONALS.find(p=>p.id===recipient)||PROFESSIONALS[0];
    const stars="â­".repeat(rating);
    const msg=`ðŸ’¬ *CLIENT REVIEW â€” Nigeria Drug Checker*\nðŸ• ${ts()}\n\nðŸ‘¤ *From:* ${name||"Anonymous"}\nðŸ‘¨â€âš•ï¸ *For:* ${pro.name}\n${stars} (${rating}/5)\n\nðŸ“ *Review:*\n${text}\n\n_Sent via Nigeria Drug Checker â€” MCAIS_`;
    window.open(waUrl(pro.whatsapp,msg),"_blank");
    setSent(true);
  }

  return(
    <Card style={{borderTop:`3px solid ${C.blue}`}}>
      <STitle>Leave a review</STitle>
      <p style={{fontSize:13,color:C.muted,marginBottom:16}}>Your review goes directly to the professional on WhatsApp.</p>

      <div style={{marginBottom:16}}>
        <label style={{fontSize:13,color:C.muted,display:"block",marginBottom:8}}>Review for:</label>
        {PROFESSIONALS.map(p=>(
          <div key={p.id} onClick={()=>setRecipient(p.id)}
            style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",
              border:`1.5px solid ${recipient===p.id?p.color:C.border}`,
              borderRadius:8,marginBottom:8,cursor:"pointer"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:p.color,
              display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700}}>
              {p.avatar}
            </div>
            <span style={{fontSize:13,fontWeight:600,color:C.text}}>{p.name}</span>
            {recipient===p.id&&<span style={{marginLeft:"auto",color:p.color,fontSize:18}}>âœ“</span>}
          </div>
        ))}
      </div>

      <Inp label="Your name" placeholder="e.g. Adaeze Okonkwo" value={name} onChange={setName}/>
      <div style={{marginBottom:12}}>
        <label style={{fontSize:13,color:C.muted,display:"block",marginBottom:6}}>Rating</label>
        <div style={{display:"flex",gap:8}}>
          {[1,2,3,4,5].map(n=>(
            <button key={n} onClick={()=>setRating(n)}
              style={{fontSize:24,background:"none",border:"none",cursor:"pointer",
                opacity:n<=rating?1:0.3,transition:"opacity 0.15s"}}>â­</button>
          ))}
          <span style={{fontSize:13,color:C.muted,alignSelf:"center",marginLeft:4}}>{rating}/5</span>
        </div>
      </div>
      <Txt label="Your review" placeholder="Tell us about your experienceâ€¦" value={text} onChange={setText} rows={4}/>
      {sent
        ?<div style={{background:"#F0FDF4",border:`1px solid ${C.green}`,borderRadius:8,
            padding:"10px 14px",fontSize:13,color:"#14532D"}}>âœ… Review sent! Thank you.</div>
        :<Btn label="ðŸ“² Send review on WhatsApp" onClick={send} disabled={!text.trim()} full/>
      }
    </Card>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// AUTH MODAL
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function AuthModal({onClose,onLogin}){
  const[mode,setMode]=useState("login");
  const[email,setEmail]=useState("");
  const[name,setName]=useState("");
  const[phone,setPhone]=useState("");
  const[plan,setPlan]=useState("free");
  const[role,setRole]=useState("client");

  function submit(){
    if(!email) return;
    if(plan==="pro"||role==="professional"){
      const amount = role==="professional" ? 2000 : 2000;
      initPaystack({email,amount,name,onSuccess:()=>{
        onLogin({email,name,phone,plan:"pro",role,searches:0});
        onClose();
      }});
    } else {
      onLogin({email,name,phone,plan:"free",role:"client",searches:0});
      onClose();
    }
  }

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(10,22,40,0.6)",
      display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:16}}>
      <div style={{background:C.white,borderRadius:16,padding:"1.5rem",
        width:"100%",maxWidth:420,boxShadow:"0 20px 60px rgba(0,0,0,0.2)",maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{fontSize:16,fontWeight:700,color:C.navy}}>ðŸ’Š Nigeria Drug Checker</div>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.muted}}>âœ•</button>
        </div>

        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {["login","signup"].map(m=>(
            <button key={m} onClick={()=>setMode(m)} style={{
              flex:1,padding:"8px 0",fontSize:13,fontWeight:600,borderRadius:8,
              border:`1px solid ${mode===m?C.blue:C.border}`,
              background:mode===m?C.blue:C.white,
              color:mode===m?"#fff":C.muted,cursor:"pointer"}}>
              {m==="login"?"Sign in":"Create account"}
            </button>
          ))}
        </div>

        <Inp label="Email address" placeholder="you@email.com" value={email} onChange={setEmail} type="email"/>

        {mode==="signup"&&<>
          <Inp label="Full name" placeholder="Your full name" value={name} onChange={setName}/>
          <Inp label="Phone number" placeholder="08012345678" value={phone} onChange={setPhone}/>

          <div style={{marginBottom:16}}>
            <label style={{fontSize:13,color:C.muted,display:"block",marginBottom:8}}>I am a:</label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {[{id:"client",label:"ðŸ‘¤ Patient / Client",desc:"Looking for drug info"},
                {id:"professional",label:"ðŸ’Š Pharmacist / Doctor",desc:"Want to be listed â€” â‚¦2,000/mo"}].map(r=>(
                <div key={r.id} onClick={()=>setRole(r.id)} style={{
                  border:`2px solid ${role===r.id?C.blue:C.border}`,
                  borderRadius:10,padding:"10px",cursor:"pointer",
                  background:role===r.id?C.lBlue:C.white}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.text}}>{r.label}</div>
                  <div style={{fontSize:11,color:C.muted,marginTop:2}}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {role==="client"&&(
            <div style={{marginBottom:16}}>
              <label style={{fontSize:13,color:C.muted,display:"block",marginBottom:8}}>Choose plan:</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {[{id:"free",label:"Free",price:"â‚¦0/mo",desc:"5 searches/day"},
                  {id:"pro", label:"Pro", price:"â‚¦2,000/mo",desc:"Unlimited + photos",hot:true}].map(p=>(
                  <div key={p.id} onClick={()=>setPlan(p.id)} style={{
                    border:`2px solid ${plan===p.id?C.blue:C.border}`,
                    borderRadius:10,padding:"10px",cursor:"pointer",
                    background:plan===p.id?C.lBlue:C.white}}>
                    {p.hot&&<div style={{fontSize:10,fontWeight:700,color:C.blue,marginBottom:2}}>POPULAR</div>}
                    <div style={{fontSize:14,fontWeight:700,color:C.text}}>{p.label}</div>
                    <div style={{fontSize:13,color:C.blue,fontWeight:600}}>{p.price}</div>
                    <div style={{fontSize:11,color:C.muted}}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>}

        <Btn
          label={mode==="login"?"Sign in â†’":
            role==="professional"?"Continue to payment â€” â‚¦2,000/mo â†’":
            plan==="pro"?"Continue to payment â€” â‚¦2,000/mo â†’":"Create free account â†’"}
          onClick={submit} full/>
        <div style={{marginTop:10,fontSize:12,color:C.muted,textAlign:"center"}}>
          Secure payment via Paystack Â· Nigerian banks accepted
        </div>
      </div>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// NIGERIA HEALTH AI â€” Rule-based engine, no API, no cost
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const HEALTH_KB = [
  {id:"malaria_treatment",tags:["malaria","coartem","alu","artemether","treat malaria","malaria drug","malaria medicine","malaria tablet","treat fever"],title:"Malaria Treatment in Nigeria",sev:"info",answer:`**First-line treatment:** Artemether-Lumefantrine (Coartem/ALu) is the standard first-line treatment for uncomplicated malaria in Nigeria.\n\n**How to take Coartem:**\n- Adults (â‰¥35kg): 4 tablets twice daily for 3 days (24 tablets total)\n- Always take with food or milk â€” greatly improves absorption\n- Complete the full 3-day course even if feeling better\n\n**For severe malaria:** IV Artesunate â€” hospital only.\n\n**Important:** Chloroquine resistance is widespread in Nigeria. Do NOT use as first-line.\n\n**Prevention:** Insecticide-treated nets (ITNs), IPTp for pregnant women, seasonal chemoprevention for children.`},
  {id:"malaria_symptoms",tags:["malaria symptom","fever","chills","shivering","headache malaria","body ache","sweating","vomiting malaria","convulsion child","fever malaria"],title:"Malaria Symptoms in Nigeria",sev:"warning",answer:`**Common symptoms:**\n- Fever (often cyclical â€” comes and goes)\n- Chills and shivering\n- Severe headache\n- Body aches and muscle pain\n- Nausea and vomiting\n- Fatigue and weakness\n\n**Severe malaria â€” go to hospital immediately:**\n- Convulsions (especially in children under 5)\n- Altered consciousness or confusion\n- Difficulty breathing\n- Severe anaemia (very pale)\n- Unable to drink or eat\n\n**Nigerian context:** Nigeria has the world's highest malaria burden. Always test with RDT before treating â€” not every fever is malaria.`},
  {id:"tb_symptoms",tags:["tb","tuberculosis","cough blood","coughing","night sweat","weight loss","tb symptom","persistent cough","chest pain tb","chest infection"],title:"Tuberculosis (TB) in Nigeria",sev:"warning",answer:`**Common TB symptoms:**\n- Persistent cough lasting more than 2 weeks\n- Coughing up blood or blood-stained sputum\n- Night sweats\n- Unexplained weight loss\n- Fever (low-grade, persistent)\n- Chest pain and fatigue\n\n**Nigerian context:** Nigeria is one of the 30 high TB burden countries. TB/HIV co-infection is common â€” 17% of TB patients are HIV-positive.\n\n**Diagnosis:** GeneXpert MTB/RIF â€” detects TB AND drug resistance in under 2 hours. Available free through NTBLCP.\n\n**Important:** In Nigeria, persistent cough in a young person = TB until proven otherwise â€” not lung cancer.`},
  {id:"tb_treatment",tags:["tb treatment","rifampicin","isoniazid","tb drug","treat tb","tb medicine","dots","ntblcp"],title:"TB Treatment in Nigeria",sev:"info",answer:`**Standard regimen (new cases):**\n- Phase 1 (2 months): Isoniazid + Rifampicin + Pyrazinamide + Ethambutol (HRZE)\n- Phase 2 (4 months): Isoniazid + Rifampicin (HR)\n- Total: 6 months â€” treatment is FREE at NTBLCP facilities\n\n**Do NOT stop early** â€” causes drug resistance.\n\n**Critical interaction:** Rifampicin reduces oral contraceptive effectiveness by 80%. Use condoms or injectable contraception throughout TB treatment and 4 weeks after.\n\n**MDR-TB:** Drug-resistant TB requires 18â€“24 months of second-line drugs.`},
  {id:"hiv",tags:["hiv","aids","art","antiretroviral","tld","arvs","hiv drug","hiv treatment","viral load","cd4","hiv symptom"],title:"HIV/AIDS Treatment in Nigeria",sev:"info",answer:`**First-line ART in Nigeria:** Tenofovir + Lamivudine + Dolutegravir (TLD).\n\n**Key facts:**\n- ART is FREE at PEPFAR-supported facilities\n- Start ART as soon as possible after diagnosis\n- Take at the same time every day â€” consistency is critical\n- Viral load monitoring every 6â€“12 months\n\n**Nigeria's burden:** ~1.9 million Nigerians live with HIV â€” world's second largest burden. Highest prevalence in Cross River, Benue, Taraba, Akwa Ibom.\n\n**PMTCT:** HIV-positive pregnant women receive lifelong ART (Option B+) to prevent mother-to-child transmission.`},
  {id:"hypertension",tags:["high blood pressure","hypertension","bp","blood pressure","amlodipine","lisinopril","hypertension drug","bp medicine","hypertension treatment","stroke heart"],title:"Hypertension in Nigeria",sev:"info",answer:`**How common:** 1 in 3 Nigerian adults. Leading cause of stroke, chronic kidney disease, and heart failure in Nigeria.\n\n**First-line medications:**\n- Amlodipine (most common first-line)\n- Lisinopril or Enalapril\n- Hydrochlorothiazide\n- Combination: Amlodipine + Lisinopril widely used\n\n**Lifestyle changes:**\n- Reduce salt (less Maggi, bouillon cubes, processed foods)\n- Increase physical activity\n- Reduce alcohol\n- Monitor BP regularly\n\n**Target:** Below 130/80 mmHg.\n\n**Warning:** Many Nigerians diagnosed only after stroke or heart attack â€” regular BP checks are essential.`},
  {id:"diabetes",tags:["diabetes","sugar","metformin","glibenclamide","insulin","blood sugar","glucose","diabetic","type 2","diabetes drug","diabetes symptom"],title:"Diabetes in Nigeria",sev:"info",answer:`**Symptoms:** Frequent urination (especially at night), excessive thirst, unexplained weight loss, fatigue, blurred vision, slow-healing wounds, recurrent infections.\n\n**Medications in Nigeria:**\n- Metformin (first-line â€” affordable and widely available)\n- Glibenclamide (Daonil/Euglucon)\n- Insulin (Actrapid, Mixtard) for type 1 and advanced type 2\n\n**Dietary advice:**\n- Reduce white rice, eba, fufu, sugary drinks\n- Eat more vegetables, beans, unripe plantain\n- Avoid Fanta, Malta, energy drinks\n- Eat regular smaller meals\n\n**Warning:** Metformin + alcohol = dangerous lactic acidosis.`},
  {id:"sickle_cell",tags:["sickle cell","sca","hbs","genotype","as","ss","sickle","crisis","scd","sickle cell symptom","sickle cell treatment"],title:"Sickle Cell Disease in Nigeria",sev:"warning",answer:`**Nigeria's burden:** World's highest â€” 150,000 children born with SCD annually. ~25% of Nigerians carry sickle cell trait (AS).\n\n**Crisis triggers to AVOID:**\n- Dehydration â€” drink plenty of water\n- Cold weather (harmattan season)\n- Infections especially malaria\n- Physical overexertion\n- Emotional stress and alcohol\n\n**Management:**\n- Daily folic acid\n- Prophylactic penicillin (children under 5)\n- Hydroxyurea therapy\n- Malaria prevention (nets + chemoprophylaxis)\n- Regular clinic follow-up\n\n**Genetic counselling:** Pre-marital genotype testing strongly recommended. AS + AS = 25% chance of SS child.`},
  {id:"maternal",tags:["pregnant","pregnancy","antenatal","anc","maternal","eclampsia","delivery","birth","pregnancy danger","safe delivery","folic acid pregnancy"],title:"Maternal Health in Nigeria",sev:"warning",answer:`**Nigeria's MMR:** ~512 per 100,000 live births â€” one of world's highest.\n\n**Main causes of maternal death:**\n1. Haemorrhage (leading cause)\n2. Eclampsia/pre-eclampsia\n3. Sepsis\n4. Unsafe abortion\n5. Obstructed labour\n\n**Danger signs â€” seek help immediately:**\n- Severe headache with visual disturbance (eclampsia warning)\n- Vaginal bleeding at any stage\n- Convulsions\n- Difficulty breathing\n- Reduced fetal movements\n- Severe abdominal pain\n\n**ANC:** At least 8 visits. Includes HIV testing, malaria prevention (IPTp), iron + folic acid, tetanus vaccination.\n\n**Eclampsia:** IV Magnesium Sulphate (MgSO4) is drug of choice in Nigerian emergencies.`},
  {id:"lassa",tags:["lassa","lassa fever","lassa virus","haemorrhagic","bleeding disease","rat disease","lassa symptom"],title:"Lassa Fever in Nigeria",sev:"danger",answer:`**Endemic states:** Edo, Ondo, Bauchi, Taraba â€” Nigeria has world's highest Lassa fever burden.\n\n**Symptoms:**\n- Fever, weakness, headache (early)\n- Sore throat, chest pain, vomiting (progressive)\n- Bleeding from mouth, nose (severe cases)\n- Facial swelling\n\n**Treatment:** Ribavirin antiviral â€” most effective when given early. Strict IPC to prevent spread.\n\n**Prevention:**\n- Store food in rodent-proof containers\n- Avoid contact with rats and their droppings\n- Cook food thoroughly\n- Avoid bush-rat consumption\n\n**Report to NCDC:** 0800-970-0010 (toll-free)`},
  {id:"paracetamol",tags:["paracetamol dose","panadol dose","how much paracetamol","paracetamol children","paracetamol adult","paracetamol overdose"],title:"Paracetamol Dosage Guide",sev:"info",answer:`**Adult dose:** 500mgâ€“1000mg every 4â€“6 hours. Maximum: 4000mg (8 Ã— 500mg tablets) per day.\n\n**Children's dose (by weight):**\n- 10â€“15mg per kg body weight every 4â€“6 hours\n- 20kg child = 200â€“300mg per dose\n- Use paediatric syrup for children under 6\n\n**WARNINGS:**\n- Never exceed 4g/day â€” risk of serious liver damage\n- Avoid alcohol with Paracetamol\n- Do not combine with other Paracetamol-containing medications (cold remedies)\n- Reduce dose in liver disease\n\n**Overdose signs:** Nausea, vomiting, abdominal pain, jaundice â€” seek emergency care immediately.`},
  {id:"flagyl",tags:["flagyl","metronidazole","flagyl use","flagyl dose","what is flagyl","flagyl infection","metronidazole use"],title:"Flagyl (Metronidazole) â€” Uses and Dosage",sev:"warning",answer:`**What Flagyl treats:**\n- Bacterial vaginal infections\n- Dental and mouth infections\n- Stomach infections (H. pylori)\n- Pelvic inflammatory disease\n- Amoebiasis and giardia\n\n**Adult dosage:** 400â€“500mg three times daily for 5â€“7 days.\n\n**âš ï¸ CRITICAL WARNING â€” Flagyl + Alcohol:**\nCombining Flagyl with ANY alcohol (beer, palm wine, ogogoro, stout) causes severe reaction:\n- Violent nausea and vomiting\n- Flushing and sweating\n- Rapid heartbeat and headache\n\n**Avoid ALL alcohol during treatment AND 48 hours after last tablet.**`},
  {id:"child_fever",tags:["child fever","baby fever","infant fever","fever child","fever baby","temperature child","fever under 5","reduce fever","treat fever child"],title:"Managing Fever in Nigerian Children",sev:"warning",answer:`**First steps:**\n1. Take temperature â€” fever is above 37.5Â°C\n2. Remove excess clothing\n3. Give paracetamol syrup at correct dose (10â€“15mg/kg)\n4. Ensure child drinks plenty of fluids\n\n**Children's Paracetamol doses:**\n- 3â€“12 months (5â€“10kg): 60â€“120mg per dose\n- 1â€“5 years (10â€“20kg): 120â€“250mg per dose\n- 6â€“12 years (20â€“40kg): 250â€“500mg per dose\nEvery 4â€“6 hours. Maximum 4 doses per day.\n\n**Go to hospital immediately if:**\n- Temperature above 40Â°C\n- Convulsions/seizures\n- Child is unresponsive or very drowsy\n- Rash with fever\n- Baby under 3 months with any fever\n\n**Nigerian context:** Always rule out malaria in feverish child â€” do RDT test.`},
  {id:"nafdac",tags:["nafdac","fake drug","counterfeit drug","verify drug","nafdac number","genuine drug","drug check","substandard"],title:"How to Verify a Drug is Genuine",sev:"warning",answer:`**Check for NAFDAC registration number:**\nEvery genuine drug must have a NAFDAC number on the pack (e.g. A4-0001).\n\n**How to verify:**\n1. Visit nafdac.gov.ng/drug-verification\n2. Call NAFDAC: 0800-900-4477 (toll-free)\n3. Check for proper expiry date and batch number\n\n**Signs of fake drugs:**\n- Spelling errors on packaging\n- Blurred or faded print\n- Unusually cheap price\n- No NAFDAC number\n- Broken or tampered seal\n- Unusual smell or texture\n\n**Always buy from registered pharmacies only â€” never from roadside sellers.**`},
  {id:"cholera",tags:["cholera","diarrhoea","watery stool","ors","rehydration","cholera symptom","cholera treatment","dehydration","loose stool"],title:"Cholera and Diarrhoea Treatment",sev:"danger",answer:`**Immediate treatment â€” ORS:**\n- Mix one ORS sachet in 1 litre of clean water\n- Give frequently in small sips\n- Adults: 3 litres per day during diarrhoea\n\n**Home ORS if no sachets:**\n- 1 litre clean water + 6 teaspoons sugar + 1/2 teaspoon salt\n\n**Go to hospital immediately if:**\n- Severe dehydration (sunken eyes, no urine, very weak)\n- Bloody diarrhoea\n- Unable to drink\n- Baby or elderly person affected\n\n**Report outbreaks:** NCDC: 0800-970-0010\n\n**Prevention:** Clean water, handwashing, use latrines, avoid street food during outbreaks.`},
  {id:"antibiotics",tags:["antibiotic","antibiotics","antibiotic resistance","finish antibiotic","stop antibiotic","antibiotic course","antibiotic not working","how to take antibiotic"],title:"Antibiotics â€” Important Information",sev:"warning",answer:`**Always complete your antibiotic course:**\nStopping early is dangerous â€” causes antibiotic resistance.\n\n**Antibiotics do NOT treat:**\n- Common cold and flu (viral)\n- Most sore throats (usually viral)\n- COVID-19\n\n**Common Nigerian antibiotic mistakes:**\n1. Taking Flagyl with alcohol (severe reaction)\n2. Taking Ciprofloxacin with antacids (blocks absorption â€” separate by 2 hours)\n3. Taking Doxycycline with milk or dairy (reduces absorption)\n4. Stopping treatment when feeling better\n5. Buying antibiotics without prescription\n6. Sharing antibiotics with family or friends\n\n**Antibiotic resistance is a growing crisis in Nigeria â€” use only when prescribed.**`},
];

function queryAI(question) {
  if (!question || question.trim().length < 3) return null;
  const q = question.toLowerCase().trim();
  const scored = HEALTH_KB.map(entry => {
    let score = 0;
    for (const tag of entry.tags) {
      if (q.includes(tag)) score += tag.split(" ").length * 2;
      else if (tag.split(" ").some(w => q.includes(w) && w.length > 3)) score += 1;
    }
    if (entry.title.toLowerCase().split(" ").some(w => q.includes(w) && w.length > 3)) score += 1;
    return { ...entry, score };
  }).filter(e => e.score > 0).sort((a, b) => b.score - a.score);
  return scored.length > 0 ? scored[0] : null;
}

const QUICK_QS = [
  "What are malaria symptoms?",
  "How to treat malaria in Nigeria?",
  "Paracetamol dosage for children",
  "What does Flagyl treat?",
  "Signs of high blood pressure",
  "How to manage sickle cell crisis",
  "TB symptoms in Nigeria",
  "Lassa fever symptoms",
  "Diabetes diet in Nigeria",
  "How to verify a NAFDAC drug",
  "Cholera treatment with ORS",
  "Danger signs in pregnancy",
];

// â”€â”€ AI TAB COMPONENT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function AITab({ user }) {
  const [question, setQuestion] = useState("");
  const [result, setResult]     = useState(null);
  const [asked, setAsked]       = useState(false);
  const [history, setHistory]   = useState([]);

  function ask(q) {
    const query = q || question;
    if (!query.trim()) return;
    const res = queryAI(query);
    setResult(res);
    setAsked(true);
    setQuestion(query);
    setHistory(h => [{ q: query, found: !!res }, ...h.slice(0, 4)]);
  }

  const sevStyle = {
    danger:  { bg:"#FEF2F2", border:C.red,   text:"#7F1D1D", icon:"ðŸš¨" },
    warning: { bg:"#FFFBEB", border:C.amber, text:"#78350F", icon:"âš ï¸" },
    info:    { bg:C.lBlue,   border:C.blue,  text:"#1E3A8A", icon:"â„¹ï¸" },
  };

  const sty = result ? (sevStyle[result.sev] || sevStyle.info) : sevStyle.info;

  // Format markdown-like bold text
  function formatAnswer(text) {
    return text.split("\n").map((line, i) => {
      const formatted = line.replace(/\*\*(.*?)\*\*/g, (_, m) =>
        `<strong>${m}</strong>`);
      return <div key={i} style={{ marginBottom: line === "" ? 8 : 2 }}
        dangerouslySetInnerHTML={{ __html: formatted || "&nbsp;" }} />;
    });
  }

  return (
    <div>
      <Card style={{ borderTop: `3px solid ${C.blue}` }}>
        <STitle>ðŸ¤– NigeriaHealthAI â€” Ask a health question</STitle>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 16, lineHeight: 1.6 }}>
          Ask any health question in plain English. Powered by Nigerian clinical knowledge â€”
          malaria, TB, HIV, diabetes, hypertension, sickle cell, maternal health and more.
        </p>

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === "Enter" && ask()}
            placeholder="e.g. What are the symptoms of malaria?"
            style={{ flex: 1, padding: "11px 14px", fontSize: 14,
              border: `1px solid ${C.border}`, borderRadius: 8,
              outline: "none", background: C.gray, color: C.text,
              fontFamily: "inherit" }}
          />
          <Btn label="Ask â†’" onClick={() => ask()} disabled={!question.trim()} />
        </div>

        {/* Quick questions */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontWeight: 600 }}>
            QUICK QUESTIONS:
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {QUICK_QS.map((q, i) => (
              <button key={i} onClick={() => ask(q)} style={{
                padding: "5px 12px", fontSize: 12, fontWeight: 500,
                border: `1px solid ${C.border}`, borderRadius: 20,
                background: C.white, color: C.muted, cursor: "pointer",
              }}>{q}</button>
            ))}
          </div>
        </div>
      </Card>

      {/* Result */}
      {asked && (
        <div style={{ background: result ? sty.bg : "#FFFBEB",
          border: `1px solid ${result ? sty.border : C.amber}`,
          borderLeft: `4px solid ${result ? sty.border : C.amber}`,
          borderRadius: "0 12px 12px 0", padding: "1rem 1.25rem", marginBottom: 16 }}>

          {result ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 20 }}>{sty.icon}</span>
                <span style={{ fontWeight: 700, fontSize: 15, color: sty.text }}>{result.title}</span>
                <span style={{ background: sty.border, color: "#fff", fontSize: 10,
                  fontWeight: 600, padding: "2px 10px", borderRadius: 20 }}>
                  Nigerian clinical database
                </span>
              </div>
              <div style={{ fontSize: 13, color: sty.text, lineHeight: 1.8 }}>
                {formatAnswer(result.answer)}
              </div>
              <div style={{ marginTop: 16, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, fontWeight: 600 }}>
                  SPEAK TO A PROFESSIONAL ABOUT THIS:
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {PROFESSIONALS.map(p => (
                    <WABtn key={p.id}
                      href={waUrl(p.whatsapp,
                        `Hello ${p.name},\n\nI asked NigeriaHealthAI: "${question}"\n\nI would like professional advice on this topic.\n\nSent via Nigeria Drug Checker â€” MCAIS`)}
                      label={p.role === "doctor" ? `Ask ${p.name.split(" ")[0]}` : `Ask ${p.name.split(" ")[1] || p.name.split(" ")[0]}`}
                      color={p.color}
                      icon={p.role === "doctor" ? "ðŸ©º" : "ðŸ’Š"} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 14, color: "#78350F", marginBottom: 12 }}>
                ðŸŸ¡ <strong>Not found in AI knowledge base</strong><br/>
                <span style={{ fontSize: 13 }}>
                  I don't have specific information about "<em>{question}</em>" yet.
                  Please ask one of our verified professionals directly.
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {PROFESSIONALS.map(p => (
                  <WABtn key={p.id}
                    href={waUrl(p.whatsapp,
                      `Hello ${p.name},\n\nI have a health question: "${question}"\n\nCould you please advise?\n\nSent via Nigeria Drug Checker â€” MCAIS`)}
                    label={`Ask ${p.name.split(" ").slice(-1)[0]}`}
                    color={p.color}
                    icon={p.role === "doctor" ? "ðŸ©º" : "ðŸ’Š"} />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* History */}
      {history.length > 1 && (
        <Card>
          <STitle>Recent questions</STitle>
          {history.slice(1).map((h, i) => (
            <div key={i} onClick={() => ask(h.q)}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0",
                borderBottom: `1px solid ${C.border}`, cursor: "pointer" }}>
              <span style={{ fontSize: 14 }}>{h.found ? "âœ…" : "ðŸŸ¡"}</span>
              <span style={{ fontSize: 13, color: C.blue, textDecoration: "underline" }}>{h.q}</span>
            </div>
          ))}
        </Card>
      )}

      <Card>
        <STitle>About NigeriaHealthAI</STitle>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
          NigeriaHealthAI is powered by a Nigerian clinical knowledge base covering 15+ health topics
          common in Nigeria â€” malaria, TB, HIV, diabetes, hypertension, sickle cell, maternal health,
          Lassa fever, and more. Built by MCAIS as part of the NigeriaHealthLLM research project.
          <br/><br/>
          <strong style={{ color: C.text }}>âš ï¸ This is not a substitute for professional medical advice.</strong>{" "}
          Always consult a qualified pharmacist or doctor for your specific situation.
        </div>
      </Card>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// LANDING PAGE
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function Landing({onStart}){
  const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>20);
    window.addEventListener("scroll",fn);
    return()=>window.removeEventListener("scroll",fn);
  },[]);

  return(
    <div>
      {/* Nav */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:200,
        background:scrolled?"rgba(255,255,255,0.95)":"transparent",
        backdropFilter:scrolled?"blur(12px)":"none",
        borderBottom:scrolled?`1px solid ${C.border}`:"none",
        transition:"all 0.3s",padding:"14px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:34,height:34,background:C.navy,borderRadius:9,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>ðŸ’Š</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:scrolled?C.navy:"#fff",
                fontFamily:"'DM Serif Display',Georgia,serif"}}>Nigeria Drug Checker</div>
              <div style={{fontSize:9,color:scrolled?C.muted:"rgba(255,255,255,0.6)",
                letterSpacing:"0.1em",textTransform:"uppercase"}}>Powered by MCAIS</div>
            </div>
          </div>
          <button onClick={onStart} style={{background:C.blue,color:"#fff",border:"none",
            borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:600,cursor:"pointer"}}>
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{background:`linear-gradient(135deg,${C.navy} 0%,#0F2D6B 50%,#1A3A8C 100%)`,
        minHeight:"100vh",display:"flex",alignItems:"center",padding:"120px 24px 80px"}}>
        <div style={{maxWidth:700,margin:"0 auto",textAlign:"center"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,
            background:"rgba(26,86,219,0.3)",border:"1px solid rgba(26,86,219,0.5)",
            borderRadius:50,padding:"6px 16px",marginBottom:24}}>
            <span style={{width:6,height:6,background:"#4ADE80",borderRadius:"50%",display:"inline-block"}}/>
            <span style={{fontSize:12,color:"#94D2FF",fontWeight:600,letterSpacing:"0.05em"}}>
              TRUSTED BY NIGERIAN HEALTHCARE WORKERS
            </span>
          </div>
          <h1 style={{fontSize:48,fontWeight:700,color:"#fff",lineHeight:1.15,
            fontFamily:"'DM Serif Display',Georgia,serif",marginBottom:20}}>
            Nigeria's first<br/><span style={{color:"#60A5FA"}}>AI-powered</span><br/>drug safety platform
          </h1>
          <p style={{fontSize:16,color:"rgba(255,255,255,0.75)",lineHeight:1.7,marginBottom:32,maxWidth:500,margin:"0 auto 32px"}}>
            Check drug interactions with Nigerian clinical context. Send drug photos to verified pharmacists on WhatsApp. Built for 220 million Nigerians.
          </p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginBottom:40}}>
            <button onClick={onStart} style={{background:C.blue,color:"#fff",border:"none",
              borderRadius:10,padding:"14px 32px",fontSize:16,fontWeight:700,cursor:"pointer"}}>
              Start for free â†’
            </button>
            <button onClick={onStart} style={{background:"rgba(255,255,255,0.1)",color:"#fff",
              border:"1px solid rgba(255,255,255,0.2)",borderRadius:10,
              padding:"14px 32px",fontSize:16,fontWeight:600,cursor:"pointer"}}>
              See professionals â†’
            </button>
          </div>
          <div style={{display:"flex",gap:32,justifyContent:"center"}}>
            {[["150+","Drug combinations"],["2","Verified professionals"],["37","States covered"]].map(([n,l])=>(
              <div key={n} style={{textAlign:"center"}}>
                <div style={{fontSize:24,fontWeight:700,color:"#60A5FA"}}>{n}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.6)"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{padding:"80px 24px",background:C.white}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:50}}>
            <div style={{fontSize:12,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",
              color:C.blue,marginBottom:10}}>WHY NIGERIA DRUG CHECKER</div>
            <h2 style={{fontSize:36,fontWeight:700,color:C.navy,
              fontFamily:"'DM Serif Display',Georgia,serif"}}>Built for Nigerian healthcare</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:20}}>
            {[
              {i:"ðŸ”¬",t:"Nigerian drug database",d:"150+ interactions including local brand names â€” Flagyl, Coartem, Septrin, Ampiclox, Panadol. Built for how Nigerians actually talk about drugs."},
              {i:"ðŸ“²",t:"Direct WhatsApp access",d:"Every result connects you to a verified Nigerian pharmacist or doctor on WhatsApp. Professional advice in minutes, not hours."},
              {i:"ðŸ“¸",t:"Drug photo upload",d:"Upload a photo of any drug pack. Our verified professionals review it and respond directly on WhatsApp."},
              {i:"ðŸ’Š",t:"Verified professionals",d:`${PROFESSIONALS.length} verified pharmacists and doctors ready to help. Filter by specialty, location, and availability.`},
              {i:"ðŸ‡³ðŸ‡¬",t:"Nigerian clinical context",d:"Unlike Western AI, our database prioritises Nigerian disease patterns â€” TB, malaria, sickle cell, and local drug availability."},
              {i:"ðŸ”’",t:"Subscription plans",d:"Free plan for patients. Pro plan for heavy users. Professional listing for pharmacists and doctors. Powered by Paystack."},
            ].map((f,i)=>(
              <div key={i} style={{background:C.gray,borderRadius:14,padding:"1.5rem",
                border:`1px solid ${C.border}`}}>
                <span style={{fontSize:28}}>{f.i}</span>
                <div style={{fontSize:15,fontWeight:700,color:C.text,margin:"10px 0 6px"}}>{f.t}</div>
                <div style={{fontSize:13,color:C.muted,lineHeight:1.6}}>{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div style={{padding:"80px 24px",background:C.gray}}>
        <div style={{maxWidth:900,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:50}}>
            <div style={{fontSize:12,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",
              color:C.blue,marginBottom:10}}>PRICING</div>
            <h2 style={{fontSize:36,fontWeight:700,color:C.navy,
              fontFamily:"'DM Serif Display',Georgia,serif"}}>Simple Nigerian pricing</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:20}}>
            {[
              {n:"Free",p:"â‚¦0",per:"/month",d:"For patients",hi:false,
               f:["5 drug checks/day","Basic drug database","WhatsApp pharmacist access","Community reviews"],
               cta:"Get started free"},
              {n:"Pro",p:"â‚¦2,000",per:"/month",d:"For frequent users",hi:true,
               f:["Unlimited drug checks","Drug photo uploads","Priority professional access","Full drug database","All 150+ interactions"],
               cta:"Get Pro â†’"},
              {n:"Professional",p:"â‚¦2,000",per:"/month",d:"For pharmacists & doctors",hi:false,
               f:["Listed in professional directory","Receive client WhatsApp enquiries","Verified badge on profile","Monthly client report","MCAIS partnership badge"],
               cta:"Join as professional â†’"},
            ].map((p,i)=>(
              <div key={i} style={{background:p.hi?C.navy:C.white,borderRadius:16,padding:"2rem",
                border:`${p.hi?"2px":"1px"} solid ${p.hi?C.blue:C.border}`,position:"relative"}}>
                {p.hi&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",
                  background:C.blue,color:"#fff",fontSize:11,fontWeight:700,
                  padding:"4px 16px",borderRadius:20}}>MOST POPULAR</div>}
                <div style={{fontSize:14,fontWeight:700,color:p.hi?"#94A3B8":C.muted,marginBottom:4}}>{p.n}</div>
                <div style={{fontSize:32,fontWeight:700,color:p.hi?"#fff":C.text}}>{p.p}
                  <span style={{fontSize:13,fontWeight:400,color:p.hi?"#94A3B8":C.muted}}>{p.per}</span>
                </div>
                <div style={{fontSize:12,color:p.hi?"#94A3B8":C.muted,marginBottom:20}}>{p.d}</div>
                {p.f.map((f,j)=>(
                  <div key={j} style={{display:"flex",gap:8,padding:"6px 0",
                    borderBottom:`1px solid ${p.hi?"rgba(255,255,255,0.1)":C.border}`}}>
                    <span style={{color:C.green}}>âœ“</span>
                    <span style={{fontSize:13,color:p.hi?"rgba(255,255,255,0.85)":C.text}}>{f}</span>
                  </div>
                ))}
                <button onClick={onStart} style={{width:"100%",padding:"12px",fontSize:14,fontWeight:700,
                  borderRadius:10,border:"none",cursor:"pointer",marginTop:20,
                  background:p.hi?C.blue:C.text,color:"#fff"}}>
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{padding:"80px 24px",background:`linear-gradient(135deg,${C.navy} 0%,#0F2D6B 100%)`}}>
        <div style={{maxWidth:600,margin:"0 auto",textAlign:"center"}}>
          <h2 style={{fontSize:38,fontWeight:700,color:"#fff",
            fontFamily:"'DM Serif Display',Georgia,serif",marginBottom:16}}>
            Start protecting Nigerian patients today
          </h2>
          <p style={{fontSize:15,color:"rgba(255,255,255,0.7)",marginBottom:32,lineHeight:1.7}}>
            Free to use. Works on any phone. Connects you to verified Nigerian professionals on WhatsApp in seconds.
          </p>
          <button onClick={onStart} style={{background:C.blue,color:"#fff",border:"none",
            borderRadius:10,padding:"14px 40px",fontSize:16,fontWeight:700,cursor:"pointer"}}>
            Get started free â†’
          </button>
          <div style={{marginTop:20,fontSize:12,color:"rgba(255,255,255,0.4)"}}>
            âœ“ No download needed &nbsp;Â·&nbsp; âœ“ Free plan available &nbsp;Â·&nbsp; âœ“ Paystack payments
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{background:C.navy,padding:"32px 24px",
        borderTop:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",
          justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:4}}>ðŸ’Š Nigeria Drug Checker</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.4)"}}>Powered by MCAIS Â· African Health AI</div>
          </div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",textAlign:"right"}}>
            Not a substitute for professional medical advice.<br/>
            Always consult your pharmacist or doctor.
          </div>
        </div>
      </div>
    </div>
  );
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// MAIN APP
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
export default function App(){
  const[page,setPage]=useState("landing");
  const[tab,setTab]=useState("checker");
  const[user,setUser]=useState(null);
  const[showAuth,setShowAuth]=useState(false);

  if(page==="landing") return(
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',system-ui,sans-serif}button{transition:all 0.15s;font-family:inherit}button:active{transform:scale(0.97)}a{transition:opacity 0.15s}a:hover{opacity:0.85}html{scroll-behavior:smooth}`}</style>
      <Landing onStart={()=>setPage("app")}/>
    </>
  );

  const TABS=[
    {id:"checker",  label:"ðŸ’Š Drug Check"},
    {id:"ai",       label:"ðŸ¤– AI Health"},
    {id:"profs",    label:"ðŸ‘¨â€âš•ï¸ Professionals"},
    {id:"photo",    label:"ðŸ“¸ Photo"},
    {id:"reviews",  label:"â­ Review"},
  ];

  return(
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',system-ui,sans-serif;background:#F1F5F9}input:focus,textarea:focus{border-color:#1A56DB!important;box-shadow:0 0 0 3px rgba(26,86,219,0.1)}button{transition:all 0.15s}button:not(:disabled):active{transform:scale(0.97)}`}</style>

      {/* Header */}
      <div style={{background:C.navy,padding:"12px 16px",position:"sticky",top:0,zIndex:100}}>
        <div style={{maxWidth:680,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>setPage("landing")}>
            <div style={{width:32,height:32,background:C.blue,borderRadius:8,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>ðŸ’Š</div>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:"#fff",fontFamily:"'DM Serif Display',Georgia,serif"}}>Nigeria Drug Checker</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,0.5)",letterSpacing:"0.08em",textTransform:"uppercase"}}>MCAIS</div>
            </div>
          </div>
          {user
            ?<div style={{display:"flex",alignItems:"center",gap:8}}>
               <div style={{width:30,height:30,borderRadius:"50%",background:C.blue,
                 display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:700}}>
                 {(user.name||user.email).charAt(0).toUpperCase()}
               </div>
               <div style={{fontSize:11,color:"rgba(255,255,255,0.7)"}}>
                 <div style={{fontWeight:600,color:"#fff"}}>{user.name||user.email.split("@")[0]}</div>
                 <div style={{color:user.plan==="pro"?"#60A5FA":"rgba(255,255,255,0.5)",fontSize:10}}>
                   {user.plan==="pro"?"Pro âœ“":"Free"}
                 </div>
               </div>
             </div>
            :<button onClick={()=>setShowAuth(true)} style={{background:C.blue,color:"#fff",border:"none",
               borderRadius:8,padding:"7px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>
               Sign in / Subscribe
             </button>
          }
        </div>
      </div>

      <div style={{maxWidth:680,margin:"0 auto",padding:"16px 16px 80px"}}>
        {/* Upsell banner */}
        {!user&&(
          <div style={{background:C.navy,borderRadius:12,padding:"12px 16px",marginBottom:16,
            display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:"#fff"}}>Upgrade to Pro â€” â‚¦2,000/month</div>
              <div style={{fontSize:12,color:"#94A3B8",marginTop:2}}>Unlimited checks Â· Photo uploads Â· Priority access</div>
            </div>
            <button onClick={()=>setShowAuth(true)} style={{background:C.blue,color:"#fff",border:"none",
              borderRadius:8,padding:"7px 14px",fontSize:12,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
              Get Pro â†’
            </button>
          </div>
        )}

        <AdBanner/>

        {/* Tabs */}
        <div style={{display:"flex",gap:4,marginBottom:16,background:C.white,
          borderRadius:12,padding:4,border:`1px solid ${C.border}`}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              flex:1,padding:"8px 4px",fontSize:11,fontWeight:600,borderRadius:8,border:"none",
              background:tab===t.id?C.blue:"transparent",
              color:tab===t.id?"#fff":C.muted,cursor:"pointer"}}>
              {t.label}
            </button>
          ))}
        </div>

        {tab==="checker" &&<DrugTab    user={user}/>}
        {tab==="ai"      &&<AITab      user={user}/>}
        {tab==="profs"   &&<ProfsTab/>}
        {tab==="photo"   &&<PhotoTab   user={user}/>}
        {tab==="reviews" &&<ReviewTab  user={user}/>}

        <div style={{textAlign:"center",color:C.muted,fontSize:11,padding:"1rem 0",lineHeight:1.8}}>
          Nigeria Drug Checker Â· Powered by MCAIS Â· Free to use<br/>
          Not a substitute for professional medical advice.
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.white,
        borderTop:`1px solid ${C.border}`,display:"flex",padding:"8px 0 12px",justifyContent:"space-around"}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            background:"none",border:"none",cursor:"pointer",
            color:tab===t.id?C.blue:C.muted,
            fontSize:10,fontWeight:tab===t.id?700:400}}>
            <span style={{fontSize:20}}>{t.label.split(" ")[0]}</span>
            <span>{t.label.split(" ").slice(1).join(" ")}</span>
          </button>
        ))}
      </div>

      {showAuth&&<AuthModal onClose={()=>setShowAuth(false)} onLogin={u=>{setUser(u);setShowAuth(false);}}/>}
    </>
  );
}
