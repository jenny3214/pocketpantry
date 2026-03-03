import { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, SafeAreaView, Modal, Dimensions, Alert
} from "react-native";

const C = {
  bg: "#f5f0e8", card: "#fff", accent: "#4caf50",
  red: "#e53935", blue: "#1e88e5", orange: "#fb8c00",
  text: "#1a1a1a", muted: "#888", border: "#ddd",
};

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const INIT_ITEMS = [
  { id:1, name:"Fuji Apple",  category:"fruits", qty:21, expPct:70, icon:"🍎" },
  { id:2, name:"Grapes",      category:"fruits", qty:3,  expPct:20, icon:"🍇" },
  { id:3, name:"Avocado",     category:"fruits", qty:10, expPct:65, icon:"🥑" },
  { id:4, name:"Broccoli",    category:"fruits", qty:1,  expPct:60, icon:"🥦" },
  { id:5, name:"Milk",        category:"dairy",  qty:1,  expPct:40, icon:"🥛" },
  { id:6, name:"Cheese",      category:"dairy",  qty:2,  expPct:60, icon:"🧀" },
  { id:7, name:"Chicken",     category:"meat",   qty:3,  expPct:30, icon:"🍗" },
  { id:8, name:"Salmon",      category:"meat",   qty:2,  expPct:50, icon:"🐟" },
];

const INIT_RECIPES = [
  { id:1, name:"Spaghetti & Meatballs", category:"meat",  servings:2, prepTime:"15 min", cookTime:"30 min", ingredients:["Spaghetti","Ground beef","Tomato sauce","Garlic"], directions:["Boil and cook spaghetti.","Brown beef with garlic.","Add sauce and simmer.","Combine and serve."], notes:"Season generously!" },
  { id:2, name:"Tacos",                  category:"meat",  servings:4, prepTime:"10 min", cookTime:"15 min", ingredients:["Tortillas","Ground beef","Lettuce","Tomato","Cheese"], directions:["Cook beef with seasoning.","Warm tortillas.","Assemble with toppings."], notes:"" },
  { id:3, name:"Fried Rice",             category:"vegan", servings:2, prepTime:"5 min",  cookTime:"10 min", ingredients:["Rice","Soy sauce","Eggs","Carrots","Peas"], directions:["Use day-old rice.","Stir-fry vegetables.","Add rice and soy sauce.","Scramble in eggs."], notes:"Day-old rice is best." },
  { id:4, name:"Ceviche",                category:"fish",  servings:2, prepTime:"20 min", cookTime:"0 min",  ingredients:["White fish","Lime juice","Cilantro","Onion"], directions:["Dice fish.","Marinate in lime 15 min.","Mix in vegetables.","Serve with chips."], notes:"" },
];

// ── helpers ────────────────────────────────────────────────────────────────
function expColor(pct) { return pct > 50 ? C.accent : pct > 25 ? C.orange : C.red; }

function Bar({ pct, color }) {
  return (
    <View style={{ height:6, width:70, backgroundColor:"#e0e0e0", borderRadius:3 }}>
      <View style={{ height:6, width:`${pct}%`, backgroundColor:color, borderRadius:3 }} />
    </View>
  );
}

function Pill({ label, active, color = C.accent, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ paddingHorizontal:14, paddingVertical:6, borderRadius:20, backgroundColor: active ? color : "#eee", marginRight:8 }}>
      <Text style={{ color: active ? "#fff" : C.text, fontWeight:"600", fontSize:13 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function Btn({ label, color = C.accent, onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={[{ backgroundColor:color, borderRadius:10, paddingVertical:11, paddingHorizontal:18, alignItems:"center" }, style]}>
      <Text style={{ color:"#fff", fontWeight:"700", fontSize:14 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function AppModal({ visible, title, onClose, children }) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex:1, backgroundColor:"rgba(0,0,0,0.4)", justifyContent:"flex-end" }}>
        <View style={{ backgroundColor:C.card, borderTopLeftRadius:20, borderTopRightRadius:20, padding:24, maxHeight:"85%" }}>
          <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <Text style={{ fontSize:18, fontWeight:"800" }}>{title}</Text>
            <TouchableOpacity onPress={onClose}><Text style={{ fontSize:26, color:C.muted }}>×</Text></TouchableOpacity>
          </View>
          <ScrollView>{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function Field({ label, value, onChange, multiline }) {
  return (
    <View style={{ marginBottom:12 }}>
      <Text style={{ fontWeight:"600", fontSize:13, marginBottom:4 }}>{label}</Text>
      <TextInput value={value} onChangeText={onChange} multiline={multiline} numberOfLines={multiline ? 4 : 1}
        style={{ borderWidth:1, borderColor:C.border, borderRadius:8, padding:10, fontSize:14, textAlignVertical: multiline ? "top" : "auto" }} />
    </View>
  );
}

// ── ONBOARDING ─────────────────────────────────────────────────────────────
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  if (step === 0) return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg, alignItems:"center", justifyContent:"center", gap:24 }}>
      <Text style={{ fontSize:52 }}>🥘</Text>
      <Text style={{ fontSize:34, fontWeight:"900", color:C.accent }}>PantryMate</Text>
      <Text style={{ color:C.muted, marginTop:-12 }}>Your kitchen, organized.</Text>
      <View style={{ flexDirection:"row", gap:12 }}>
        <Btn label="New here!" onPress={() => setStep(1)} />
        <Btn label="I have an account" color="#888" onPress={onDone} />
      </View>
    </SafeAreaView>
  );
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg, alignItems:"center", justifyContent:"center", padding:32, gap:20 }}>
      <Text style={{ fontSize:48 }}>👋</Text>
      <Text style={{ fontSize:24, fontWeight:"800" }}>Welcome!</Text>
      <Text style={{ textAlign:"center", color:C.muted, lineHeight:22 }}>Track your fridge, plan meals, discover recipes, and monitor your nutrition — all in one place.</Text>
      <Btn label="Get Started →" onPress={onDone} style={{ width:200 }} />
    </SafeAreaView>
  );
}

// ── INVENTORY ──────────────────────────────────────────────────────────────
function Inventory() {
  const [items, setItems] = useState(INIT_ITEMS);
  const [cat, setCat] = useState("fruits");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [ni, setNi] = useState({ name:"", icon:"🥦", category:"fruits", qty:"1", expPct:"80", notes:"" });

  const cats = [...new Set(items.map(i => i.category))];
  const filtered = items.filter(i => i.category === cat);

  const addItem = () => {
    if (!ni.name.trim()) return;
    setItems(prev => [...prev, { ...ni, id:Date.now(), qty:+ni.qty, expPct:+ni.expPct }]);
    setShowAdd(false);
    setNi({ name:"", icon:"🥦", category:"fruits", qty:"1", expPct:"80", notes:"" });
  };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <View style={{ backgroundColor:C.card, padding:16, paddingBottom:0, elevation:2 }}>
        <Text style={{ fontSize:22, fontWeight:"800", marginBottom:12 }}>🧊 Fridge 1</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom:12 }}>
          {cats.map(c => <Pill key={c} label={c} active={cat===c} onPress={() => setCat(c)} />)}
        </ScrollView>
      </View>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:100 }}>
        <View style={{ flexDirection:"row", flexWrap:"wrap", gap:12 }}>
          {filtered.map(item => (
            <TouchableOpacity key={item.id} onPress={() => setSelected(item)}
              style={{ width:"30%", backgroundColor:C.card, borderRadius:14, padding:10, alignItems:"center", elevation:1 }}>
              <Text style={{ fontSize:30 }}>{item.icon}</Text>
              <Text style={{ fontSize:11, fontWeight:"600", textAlign:"center", marginBottom:4 }}>{item.name}</Text>
              <Text style={{ fontSize:11, color:C.muted, marginBottom:4 }}>×{item.qty}</Text>
              <View style={{ flexDirection:"row", alignItems:"center", gap:4 }}>
                <Text style={{ fontSize:9, color:C.muted }}>E</Text>
                <Bar pct={item.expPct} color={expColor(item.expPct)} />
              </View>
              <View style={{ flexDirection:"row", alignItems:"center", gap:4, marginTop:2 }}>
                <Text style={{ fontSize:9, color:C.muted }}>Q</Text>
                <Bar pct={Math.min(100, item.qty * 8)} color={C.blue} />
              </View>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={() => setShowAdd(true)}
            style={{ width:"30%", backgroundColor:"#f0f0f0", borderRadius:14, padding:10, alignItems:"center", justifyContent:"center", borderWidth:2, borderColor:"#ddd", borderStyle:"dashed", minHeight:100 }}>
            <Text style={{ fontSize:28, color:C.muted }}>+</Text>
            <Text style={{ fontSize:11, color:C.muted }}>add item</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Item Detail */}
      <AppModal visible={!!selected} title={selected?.name || ""} onClose={() => setSelected(null)}>
        {selected && <>
          <Text style={{ textAlign:"center", fontSize:56, marginBottom:8 }}>{selected.icon}</Text>
          <Text style={{ color:C.muted, textAlign:"center", marginBottom:12 }}>Stored in Fridge 1</Text>
          <View style={{ backgroundColor:"#f9f9f9", borderRadius:10, padding:12, marginBottom:10 }}>
            <Text><Text style={{ fontWeight:"700" }}>Quantity: </Text>{selected.qty}</Text>
          </View>
          <View style={{ backgroundColor:"#f9f9f9", borderRadius:10, padding:12, marginBottom:10 }}>
            <Text style={{ fontWeight:"700", marginBottom:6 }}>Expiration:</Text>
            <Bar pct={selected.expPct} color={expColor(selected.expPct)} />
            <Text style={{ fontSize:12, color: selected.expPct < 25 ? C.red : C.muted, marginTop:4 }}>
              {selected.expPct < 25 ? "⚠️ Expiring soon!" : selected.expPct > 60 ? "✅ Fresh" : "🟡 Use soon"}
            </Text>
          </View>
          {selected.notes ? <Text style={{ marginBottom:10 }}><Text style={{ fontWeight:"700" }}>Notes: </Text>{selected.notes}</Text> : null}
          <Btn label="Remove Item" color={C.red} onPress={() => { setItems(p => p.filter(i => i.id !== selected.id)); setSelected(null); }} style={{ marginTop:8 }} />
        </>}
      </AppModal>

      {/* Add Item */}
      <AppModal visible={showAdd} title="Add Ingredient" onClose={() => setShowAdd(false)}>
        <Field label="Name" value={ni.name} onChange={v => setNi(n=>({...n,name:v}))} />
        <Field label="Icon (emoji)" value={ni.icon} onChange={v => setNi(n=>({...n,icon:v}))} />
        <Field label="Quantity" value={ni.qty} onChange={v => setNi(n=>({...n,qty:v}))} />
        <Field label="Notes" value={ni.notes} onChange={v => setNi(n=>({...n,notes:v}))} />
        <Btn label="Add to Fridge" onPress={addItem} style={{ marginTop:8 }} />
      </AppModal>
    </SafeAreaView>
  );
}

// ── SHOPPING ───────────────────────────────────────────────────────────────
function Shopping() {
  const [items, setItems] = useState([
    { id:1, name:"Pasta",       done:false },
    { id:2, name:"Tomato sauce",done:true  },
    { id:3, name:"Ground beef", done:false },
    { id:4, name:"Olive oil",   done:false },
    { id:5, name:"Garlic",      done:true  },
  ]);
  const [tab, setTab] = useState("todo");
  const [newName, setNewName] = useState("");

  const toggle = id => setItems(p => p.map(i => i.id===id ? {...i,done:!i.done} : i));
  const add = () => { if (!newName.trim()) return; setItems(p => [...p, { id:Date.now(), name:newName, done:false }]); setNewName(""); };
  const shown = items.filter(i => tab==="done" ? i.done : !i.done);

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <Text style={{ fontSize:22, fontWeight:"800", padding:16, paddingBottom:8 }}>🛒 Shopping List</Text>
      <View style={{ flexDirection:"row", paddingHorizontal:16, gap:8, marginBottom:12 }}>
        <Pill label={`🔄 To Buy (${items.filter(i=>!i.done).length})`} active={tab==="todo"} onPress={() => setTab("todo")} />
        <Pill label={`✅ Done (${items.filter(i=>i.done).length})`}    active={tab==="done"} color={C.blue} onPress={() => setTab("done")} />
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal:16, paddingBottom:100 }}>
        <View style={{ backgroundColor:C.card, borderRadius:16, padding:16, elevation:1 }}>
          {shown.map(item => (
            <TouchableOpacity key={item.id} onPress={() => toggle(item.id)}
              style={{ flexDirection:"row", alignItems:"center", gap:12, paddingVertical:12, borderBottomWidth:1, borderBottomColor:C.border }}>
              <View style={{ width:24, height:24, borderRadius:12, borderWidth:2, borderColor: item.done ? C.accent : C.border, backgroundColor: item.done ? C.accent : "transparent", alignItems:"center", justifyContent:"center" }}>
                {item.done && <Text style={{ color:"#fff", fontSize:13 }}>✓</Text>}
              </View>
              <Text style={{ fontSize:15, color: item.done ? C.muted : C.text, textDecorationLine: item.done ? "line-through" : "none" }}>{item.name}</Text>
            </TouchableOpacity>
          ))}
          <View style={{ flexDirection:"row", gap:8, marginTop:14 }}>
            <TextInput value={newName} onChangeText={setNewName} placeholder="Add item..." returnKeyType="done" onSubmitEditing={add}
              style={{ flex:1, borderWidth:1, borderColor:C.border, borderRadius:8, padding:10, fontSize:14 }} />
            <Btn label="Add" onPress={add} />
          </View>
        </View>

        <View style={{ backgroundColor:C.card, borderRadius:16, padding:16, elevation:1, marginTop:16 }}>
          <Text style={{ fontWeight:"700", color:C.muted, marginBottom:10 }}>⭐ Recommended</Text>
          {["Spinach","Greek Yogurt","Salmon","Brown Rice"].map(name => (
            <View key={name} style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"center", paddingVertical:8, borderBottomWidth:1, borderBottomColor:C.border }}>
              <Text style={{ fontSize:14 }}>{name}</Text>
              <TouchableOpacity onPress={() => setItems(p => [...p, { id:Date.now(), name, done:false }])}
                style={{ backgroundColor:"#e8f5e9", borderRadius:12, paddingHorizontal:12, paddingVertical:4 }}>
                <Text style={{ color:C.accent, fontWeight:"700" }}>+</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── RECIPES ────────────────────────────────────────────────────────────────
function Recipes() {
  const [recipes, setRecipes] = useState(INIT_RECIPES);
  const [selected, setSelected] = useState(null);
  const [tag, setTag] = useState("all");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [nr, setNr] = useState({ name:"", category:"meat", servings:"2", prepTime:"", cookTime:"", ingredients:"", directions:"", notes:"" });

  const filtered = recipes.filter(r => (tag==="all" || r.category===tag) && r.name.toLowerCase().includes(search.toLowerCase()));

  const addRecipe = () => {
    if (!nr.name.trim()) return;
    setRecipes(p => [...p, { ...nr, id:Date.now(), servings:+nr.servings, ingredients:nr.ingredients.split(",").map(s=>s.trim()), directions:nr.directions.split("\n").filter(Boolean) }]);
    setShowAdd(false);
  };

  if (selected) return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <TouchableOpacity onPress={() => setSelected(null)} style={{ padding:16, paddingBottom:0 }}>
        <Text style={{ fontSize:28 }}>←</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:100 }}>
        <Text style={{ fontSize:24, fontWeight:"800", marginBottom:12 }}>{selected.name}</Text>
        <View style={{ flexDirection:"row", gap:10, marginBottom:16 }}>
          {[["👥", selected.servings+" srv"], ["⏱", selected.prepTime], ["🔥", selected.cookTime]].map(([icon,label]) => (
            <View key={label} style={{ flex:1, backgroundColor:C.card, borderRadius:12, padding:10, alignItems:"center", elevation:1 }}>
              <Text>{icon}</Text><Text style={{ fontSize:11, color:C.muted, marginTop:2 }}>{label}</Text>
            </View>
          ))}
        </View>
        <View style={{ backgroundColor:C.card, borderRadius:14, padding:16, marginBottom:12, elevation:1 }}>
          <Text style={{ fontWeight:"800", marginBottom:8 }}>Ingredients</Text>
          {selected.ingredients.map((ing,i) => <Text key={i} style={{ paddingVertical:4, borderBottomWidth:1, borderBottomColor:C.border, fontSize:14 }}>• {ing}</Text>)}
        </View>
        <View style={{ backgroundColor:C.card, borderRadius:14, padding:16, marginBottom:12, elevation:1 }}>
          <Text style={{ fontWeight:"800", marginBottom:8 }}>Directions</Text>
          {selected.directions.map((d,i) => <Text key={i} style={{ paddingVertical:6, borderBottomWidth:1, borderBottomColor:C.border, fontSize:14 }}>{i+1}. {d}</Text>)}
        </View>
        {!!selected.notes && <View style={{ backgroundColor:"#fff8e1", borderRadius:14, padding:16 }}><Text>📝 {selected.notes}</Text></View>}
      </ScrollView>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <View style={{ padding:16, paddingBottom:8, flexDirection:"row", justifyContent:"space-between", alignItems:"center" }}>
        <Text style={{ fontSize:22, fontWeight:"800" }}>🍳 Recipes</Text>
        <Btn label="+ Add" onPress={() => setShowAdd(true)} style={{ paddingVertical:7, paddingHorizontal:14 }} />
      </View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search recipes or ingredients..."
        style={{ marginHorizontal:16, marginBottom:10, borderWidth:1, borderColor:C.border, borderRadius:12, padding:10, fontSize:14, backgroundColor:C.card }} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft:16, marginBottom:10 }}>
        {["all","meat","vegan","fish","Chinese","Indian"].map(t => <Pill key={t} label={t} active={tag===t} color={C.orange} onPress={() => setTag(t)} />)}
      </ScrollView>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:100 }}>
        <View style={{ flexDirection:"row", flexWrap:"wrap", gap:12 }}>
          {filtered.map(r => (
            <TouchableOpacity key={r.id} onPress={() => setSelected(r)}
              style={{ width:"47%", backgroundColor:C.card, borderRadius:14, padding:16, elevation:1 }}>
              <Text style={{ fontSize:28, marginBottom:6 }}>🍽</Text>
              <Text style={{ fontWeight:"700", fontSize:14 }}>{r.name}</Text>
              <Text style={{ fontSize:12, color:C.muted, marginTop:4 }}>{r.servings} srv • {r.cookTime}</Text>
              <View style={{ marginTop:8, backgroundColor:"#e8f5e9", borderRadius:10, paddingHorizontal:8, paddingVertical:2, alignSelf:"flex-start" }}>
                <Text style={{ color:C.accent, fontSize:11, fontWeight:"600" }}>{r.category}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <AppModal visible={showAdd} title="Add Recipe" onClose={() => setShowAdd(false)}>
        <Field label="Recipe Name"       value={nr.name}        onChange={v=>setNr(n=>({...n,name:v}))} />
        <Field label="Prep Time"         value={nr.prepTime}    onChange={v=>setNr(n=>({...n,prepTime:v}))} />
        <Field label="Cook Time"         value={nr.cookTime}    onChange={v=>setNr(n=>({...n,cookTime:v}))} />
        <Field label="Servings"          value={nr.servings}    onChange={v=>setNr(n=>({...n,servings:v}))} />
        <Field label="Ingredients (comma-separated)" value={nr.ingredients} onChange={v=>setNr(n=>({...n,ingredients:v}))} />
        <Field label="Directions (one per line)"     value={nr.directions}  onChange={v=>setNr(n=>({...n,directions:v}))} multiline />
        <Field label="Notes"             value={nr.notes}       onChange={v=>setNr(n=>({...n,notes:v}))} />
        <Btn label="Save Recipe" onPress={addRecipe} style={{ marginTop:8 }} />
      </AppModal>
    </SafeAreaView>
  );
}

// ── MEAL PLAN ──────────────────────────────────────────────────────────────
function MealPlan() {
  const [month, setMonth] = useState(4);
  const [plan, setPlan] = useState({ Tuesday:"Tacos", Friday:"Ceviche", Sunday:"Spaghetti & Meatballs" });
  const [editing, setEditing] = useState(null);
  const [val, setVal] = useState("");

  const save = () => { if (val.trim()) setPlan(p=>({...p,[editing]:val})); setEditing(null); };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"center", padding:16, paddingBottom:8 }}>
        <Text style={{ fontSize:22, fontWeight:"800" }}>📅 Meal Plan</Text>
        <View style={{ flexDirection:"row", alignItems:"center", gap:10 }}>
          <TouchableOpacity onPress={() => setMonth(m=>(m-1+12)%12)} style={{ backgroundColor:"#eee", borderRadius:8, padding:6 }}>
            <Text style={{ fontSize:18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={{ fontWeight:"600", minWidth:70, textAlign:"center" }}>{MONTHS[month]}</Text>
          <TouchableOpacity onPress={() => setMonth(m=>(m+1)%12)} style={{ backgroundColor:"#eee", borderRadius:8, padding:6 }}>
            <Text style={{ fontSize:18 }}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:100 }}>
        {DAYS.map(day => (
          <View key={day} style={{ backgroundColor:C.card, borderRadius:14, padding:16, marginBottom:10, flexDirection:"row", justifyContent:"space-between", alignItems:"center", elevation:1 }}>
            <View>
              <Text style={{ fontWeight:"700", fontSize:15 }}>{day}</Text>
              <Text style={{ fontSize:13, color: plan[day] ? C.orange : C.muted, marginTop:2 }}>{plan[day] || "— no meal planned —"}</Text>
            </View>
            <TouchableOpacity onPress={() => { setEditing(day); setVal(plan[day]||""); }}
              style={{ backgroundColor:"#f0f0f0", borderRadius:8, paddingHorizontal:12, paddingVertical:6 }}>
              <Text style={{ fontSize:13 }}>{plan[day] ? "Edit" : "+ Add"}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <AppModal visible={!!editing} title={`Plan for ${editing}`} onClose={() => setEditing(null)}>
        <TextInput value={val} onChangeText={setVal} placeholder="Enter meal or recipe..."
          style={{ borderWidth:1, borderColor:C.border, borderRadius:8, padding:10, fontSize:14, marginBottom:12 }} />
        <View style={{ flexDirection:"row", gap:8 }}>
          <Btn label="Save" onPress={save} style={{ flex:1 }} />
          {plan[editing] && <Btn label="Remove" color={C.red} onPress={() => { setPlan(p=>{const n={...p};delete n[editing];return n;}); setEditing(null); }} style={{ flex:1 }} />}
        </View>
      </AppModal>
    </SafeAreaView>
  );
}

// ── HEALTH ─────────────────────────────────────────────────────────────────
function Health() {
  const [tab, setTab] = useState("log");
  const [mealType, setMealType] = useState("breakfast");
  const [mealInput, setMealInput] = useState("");
  const [log, setLog] = useState([
    { id:1, name:"Oatmeal",      type:"breakfast" },
    { id:2, name:"Apple",        type:"snack" },
    { id:3, name:"Chicken Rice", type:"lunch" },
    { id:4, name:"Salad",        type:"dinner" },
  ]);

  const addMeal = () => { if (!mealInput.trim()) return; setLog(p=>[...p,{id:Date.now(),name:mealInput,type:mealType}]); setMealInput(""); };

  const pieSlices = [
    { label:"Fruits & Veg",     pct:40, color:C.accent  },
    { label:"Whole Grains",     pct:25, color:C.orange   },
    { label:"Healthy Protein",  pct:25, color:C.blue     },
    { label:"Fats",             pct:10, color:C.red      },
  ];

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <Text style={{ fontSize:22, fontWeight:"800", padding:16, paddingBottom:8 }}>❤️ Health</Text>
      <View style={{ flexDirection:"row", paddingHorizontal:16, gap:8, marginBottom:12 }}>
        {[["log","📝 Log"],["charts","📊 Charts"],["activity","📈 Activity"]].map(([id,label]) => (
          <Pill key={id} label={label} active={tab===id} color="#e91e63" onPress={() => setTab(id)} />
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:100 }}>
        {tab === "log" && <>
          <View style={{ backgroundColor:C.card, borderRadius:14, padding:16, elevation:1, marginBottom:14 }}>
            <Text style={{ fontWeight:"700", marginBottom:10 }}>What did you eat today?</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom:10 }}>
              {["breakfast","lunch","dinner","snack"].map(t => <Pill key={t} label={t} active={mealType===t} color={C.orange} onPress={() => setMealType(t)} />)}
            </ScrollView>
            <View style={{ flexDirection:"row", gap:8 }}>
              <TextInput value={mealInput} onChangeText={setMealInput} placeholder="Dish or ingredients..." returnKeyType="done" onSubmitEditing={addMeal}
                style={{ flex:1, borderWidth:1, borderColor:C.border, borderRadius:8, padding:10, fontSize:14 }} />
              <Btn label="Add" color="#e91e63" onPress={addMeal} />
            </View>
          </View>
          {["breakfast","lunch","dinner","snack"].map(type => {
            const its = log.filter(l=>l.type===type);
            if (!its.length) return null;
            return (
              <View key={type} style={{ backgroundColor:C.card, borderRadius:14, padding:16, elevation:1, marginBottom:10 }}>
                <Text style={{ fontWeight:"700", textTransform:"capitalize", marginBottom:8 }}>{type}</Text>
                {its.map(it => <Text key={it.id} style={{ fontSize:14, paddingVertical:3 }}>• {it.name}</Text>)}
              </View>
            );
          })}
        </>}

        {tab === "charts" && <>
          <Text style={{ fontWeight:"700", marginBottom:10, color:C.muted }}>Your diet vs. recommended</Text>
          {pieSlices.map(s => (
            <View key={s.label} style={{ backgroundColor:C.card, borderRadius:14, padding:14, marginBottom:10, elevation:1 }}>
              <View style={{ flexDirection:"row", justifyContent:"space-between", marginBottom:6 }}>
                <Text style={{ fontWeight:"600" }}>{s.label}</Text>
                <Text style={{ color:C.muted }}>{s.pct}%</Text>
              </View>
              <View style={{ height:10, backgroundColor:"#eee", borderRadius:5 }}>
                <View style={{ height:10, width:`${s.pct}%`, backgroundColor:s.color, borderRadius:5 }} />
              </View>
            </View>
          ))}
        </>}

        {tab === "activity" && <>
          <Text style={{ fontWeight:"700", marginBottom:10, color:C.muted }}>Past 3 months</Text>
          {[
            ["Top food","🍎 Apples","#e8f5e9",C.accent],
            ["Least eaten","🥜 Peanuts","#fff3e0",C.orange],
            ["Favorite category","🥦 Fruits & Vegetables","#e8f5e9",C.accent],
            ["Least fav category","🥩 Meat","#fff3e0",C.orange],
          ].map(([label,value,bg,color]) => (
            <View key={label} style={{ backgroundColor:bg, borderRadius:14, padding:16, marginBottom:10 }}>
              <Text style={{ fontSize:12, color:C.muted }}>{label}</Text>
              <Text style={{ fontWeight:"800", fontSize:18, color, marginTop:4 }}>{value}</Text>
            </View>
          ))}
        </>}
      </ScrollView>
    </SafeAreaView>
  );
}

// ── BOTTOM NAV ─────────────────────────────────────────────────────────────
const NAV = [
  { id:"inventory", label:"🧊", title:"Inventory" },
  { id:"shopping",  label:"🛒", title:"Shopping"  },
  { id:"recipes",   label:"🍳", title:"Recipes"   },
  { id:"mealplan",  label:"📅", title:"Meal Plan" },
  { id:"health",    label:"❤️", title:"Health"    },
];

// ── ROOT ───────────────────────────────────────────────────────────────────
export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [screen, setScreen] = useState("inventory");

  if (!onboarded) return <Onboarding onDone={() => setOnboarded(true)} />;

  const screens = { inventory:<Inventory />, shopping:<Shopping />, recipes:<Recipes />, mealplan:<MealPlan />, health:<Health /> };

  return (
    <View style={{ flex:1 }}>
      {screens[screen]}
      <View style={{ flexDirection:"row", backgroundColor:C.card, borderTopWidth:1, borderTopColor:C.border, paddingBottom:20, paddingTop:8 }}>
        {NAV.map(item => (
          <TouchableOpacity key={item.id} onPress={() => setScreen(item.id)} style={{ flex:1, alignItems:"center" }}>
            <Text style={{ fontSize:22 }}>{item.label}</Text>
            <Text style={{ fontSize:10, fontWeight: screen===item.id ? "700" : "400", color: screen===item.id ? C.accent : C.muted, marginTop:2 }}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
