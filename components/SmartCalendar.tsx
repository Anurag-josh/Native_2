import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList, TextInput, Button, StyleSheet, Platform, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';


type Crop = {
  crop_id: string;
  crop_name: string;
  variety: string;
};

type Task = {
  task_name: string;
  days_after_sowing: number;
  task_description: string;
  task_type: string;
};

type Event = Task & { date: string };

const SEED_CROPS: Crop[] = [
  { crop_id: "rice_mundakan_kerala", crop_name: "Rice (Paddy)", variety: "Mundakan Season" },
  { crop_id: "coconut_wct_kerala", crop_name: "Coconut", variety: "West Coast Tall" },
  { crop_id: "rubber_rrii105_kerala", crop_name: "Rubber", variety: "RRII 105" },
  { crop_id: "pepper_panniyur1_kerala", crop_name: "Black Pepper", variety: "Panniyur-1" },
  { crop_id: "banana_nendran_kerala", crop_name: "Banana", variety: "Nendran" },
  { crop_id: "ginger_rio_kerala", crop_name: "Ginger", variety: "Rio de Janeiro" },
  { crop_id: "turmeric_prathibha_kerala", crop_name: "Turmeric", variety: "Prathibha" },
  { crop_id: "tapioca_h226_kerala", crop_name: "Tapioca (Cassava)", variety: "Sree Vijaya (H-226)" },
  { crop_id: "cardamom_malabar_kerala", crop_name: "Cardamom", variety: "Malabar" },
  { crop_id: "bittergourd_preethi_kerala", crop_name: "Bitter Gourd", variety: "Preethi" },
  { crop_id: "okra_arka_kerala", crop_name: "Okra (Lady's Finger)", variety: "Arka Anamika" },
  { crop_id: "tomato_shakthi_kerala", crop_name: "Tomato", variety: "Shakthi" },
  { crop_id: "cucumber_aa_kerala", crop_name: "Cucumber", variety: "Arunima" },
  { crop_id: "yam_gajendra_kerala", crop_name: "Elephant Foot Yam", variety: "Gajendra" },
  { crop_id: "pineapple_kew_kerala", crop_name: "Pineapple", variety: "Kew" },
  { crop_id: "jackfruit_allseason_kerala", crop_name: "Jackfruit", variety: "All Season" },
  { crop_id: "mango_neelam_kerala", crop_name: "Mango", variety: "Neelam" },
  { crop_id: "coffee_robusta_kerala", crop_name: "Coffee", variety: "Robusta" },
  { crop_id: "arecanut_mangal_kerala", crop_name: "Arecanut", variety: "Mangala" },
  { crop_id: "nutmeg_viswa_kerala", crop_name: "Nutmeg", variety: "Viswashree" }
];

const SEED_TASKS: Record<string, Task[]> = {
  "rice_mundakan_kerala": [
    { task_name: "Land Preparation", days_after_sowing: -15, task_description: "Plough the field 2-3 times and level it properly.", task_type: "Weeding" },
    { task_name: "Basal Fertilizer", days_after_sowing: 0, task_description: "Apply NPK mixture and organic manure as basal dose before transplanting.", task_type: "Fertilizer" },
    { task_name: "Transplanting", days_after_sowing: 1, task_description: "Transplant 2-3 seedlings per hill at proper spacing.", task_type: "Default" },
    { task_name: "First Weeding", days_after_sowing: 20, task_description: "Perform hand weeding to control initial weed growth.", task_type: "Weeding" },
    { task_name: "First Top Dressing", days_after_sowing: 25, task_description: "Apply first split dose of Nitrogen (Urea).", task_type: "Fertilizer" },
    { task_name: "Pest Scouting", days_after_sowing: 40, task_description: "Scout for pests like Stem Borer and Leaf Folder.", task_type: "Pest Control" },
    { task_name: "Second Top Dressing", days_after_sowing: 50, task_description: "Apply second split dose of Nitrogen and Potash.", task_type: "Fertilizer" },
    { task_name: "Harvesting", days_after_sowing: 115, task_description: "Harvest when 80% of the grains are golden yellow.", task_type: "Harvesting" }
  ],
  "coconut_wct_kerala": [
    { task_name: "Basin Opening & Weeding", days_after_sowing: 0, task_description: "Open circular basins around the palm and remove weeds before monsoon.", task_type: "Weeding" },
    { task_name: "Pre-Monsoon Fertilization", days_after_sowing: 15, task_description: "Apply 1/3 dose of NPK fertilizers along with organic manure.", task_type: "Fertilizer" },
    { task_name: "Pest Control (Rhinoceros Beetle)", days_after_sowing: 30, task_description: "Place pheromone traps to manage Rhinoceros Beetle.", task_type: "Pest Control" },
    { task_name: "Post-Monsoon Fertilization", days_after_sowing: 120, task_description: "Apply remaining 2/3 dose of NPK fertilizers.", task_type: "Fertilizer" },
    { task_name: "Irrigation Starts", days_after_sowing: 180, task_description: "Start irrigation from December to May if no rain.", task_type: "Irrigation" },
    { task_name: "Harvesting Cycle", days_after_sowing: 365, task_description: "Harvesting is typically done every 45-60 days year-round.", task_type: "Harvesting" }
  ],
  "tomato_shakthi_kerala": [
    { task_name: "Nursery Sowing", days_after_sowing: 0, task_description: "Sow seeds in nursery beds.", task_type: "Default" },
    { task_name: "Transplanting", days_after_sowing: 25, task_description: "Transplant seedlings to the main field.", task_type: "Default" },
    { task_name: "Staking", days_after_sowing: 40, task_description: "Provide support to plants using stakes to prevent lodging.", task_type: "Default" },
    { task_name: "First Fertilization", days_after_sowing: 55, task_description: "Apply first dose of NPK after transplanting.", task_type: "Fertilizer" },
    { task_name: "Disease Watch (Bacterial Wilt)", days_after_sowing: 70, task_description: "Monitor for signs of bacterial wilt.", task_type: "Pest Control" },
    { task_name: "Harvesting Starts", days_after_sowing: 90, task_description: "Begin harvesting when fruits turn from green to reddish.", task_type: "Harvesting" }
  ]
};

function getMonthMatrix(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const matrix = [];
  let week = [];
  let day = 1 - firstDay;
  for (let i = 0; i < 6; i++) {
    week = [];
    for (let j = 0; j < 7; j++, day++) {
      week.push(day > 0 && day <= daysInMonth ? day : null);
    }
    matrix.push(week);
  }
  return matrix;
}

export default function SmartCalendar() {
  const [selectedCrop, setSelectedCrop] = useState<string>(SEED_CROPS[0].crop_id);
  const [sowingDate, setSowingDate] = useState<string>("");
  const [events, setEvents] = useState<Event[]>([]);
  const [currentMonth, setCurrentMonth] = useState<number>(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskType, setNewTaskType] = useState("Note");
  const [newTaskDesc, setNewTaskDesc] = useState("");

  // Generate events only when user clicks generate
  const handleGenerate = () => {
    if (!selectedCrop || !sowingDate) return;
    const tasks = SEED_TASKS[selectedCrop] || [];
    const baseDate = new Date(sowingDate);
    const generated = tasks.map(task => ({
      ...task,
      date: new Date(baseDate.getTime() + task.days_after_sowing * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    }));
    setEvents(generated);
    setCurrentMonth(baseDate.getMonth());
    setCurrentYear(baseDate.getFullYear());
    setShowCalendar(true);
  };

  const monthMatrix = getMonthMatrix(currentYear, currentMonth);

  const openDayModal = (day: number | null) => {
    setSelectedDay(day);
    setModalVisible(true);
    setNewTaskName("");
    setNewTaskType("Note");
    setNewTaskDesc("");
  };

  const closeDayModal = () => {
    setModalVisible(false);
    setSelectedDay(null);
  };

  const handleAddTask = () => {
    if (!selectedDay || !newTaskName) return;
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
    setEvents(prev => [
      ...prev,
      {
        task_name: newTaskName,
        days_after_sowing: 0,
        task_description: newTaskDesc,
        task_type: newTaskType,
        date: dateStr,
      },
    ]);
    setNewTaskName("");
    setNewTaskDesc("");
    setNewTaskType("Note");
  };

  const handleRemoveTask = (idx: number) => {
    if (!selectedDay) return;
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
    setEvents(prev => {
      const filtered = prev.filter((e, i) => !(e.date === dateStr && getEventsForDay(selectedDay)[idx] === e));
      return filtered;
    });
  };

  const getEventsForDay = (day: number | null) => {
    if (!day) return [];
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  return (
    <View style={{ margin: 16, padding: 16, backgroundColor: '#fff', borderRadius: 12 }}>
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>Smart Calendar</Text>
      {/* Crop Dropdown */}
      <View style={{ marginBottom: 8 }}>
        <Text style={{ marginBottom: 4 }}>1. Select Your Crop</Text>
        <View style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 6, overflow: 'hidden', height: 44, justifyContent: 'center' }}>
          <Picker
            selectedValue={selectedCrop}
            onValueChange={setSelectedCrop}
            style={{ height: 44, width: '100%', color: '#222', marginTop: Platform.OS === 'android' ? -8 : 0 }}
            itemStyle={{ height: 44, color: '#222', fontSize: 16, textAlignVertical: 'center' }}
            mode="dropdown"
          >
            {SEED_CROPS.map(crop => (
              <Picker.Item key={crop.crop_id} label={`${crop.crop_name} (${crop.variety})`} value={crop.crop_id} />
            ))}
          </Picker>
        </View>
      </View>
      {/* Sowing Date */}
      <View style={{ marginBottom: 8 }}>
        <Text style={{ marginBottom: 4 }}>2. Enter Sowing Date</Text>
        <TextInput
          value={sowingDate}
          onChangeText={setSowingDate}
          placeholder="YYYY-MM-DD"
          style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6 }}
        />
      </View>
      {/* Generate Button */}
      <Button title="Generate Calendar" onPress={handleGenerate} disabled={!selectedCrop || !sowingDate} />

      {/* Calendar UI */}
      {showCalendar && (
        <>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 }}>
            <TouchableOpacity onPress={() => {
              if (currentMonth === 0) {
                setCurrentMonth(11);
                setCurrentYear(currentYear - 1);
              } else {
                setCurrentMonth(currentMonth - 1);
              }
            }}>
              <Text style={{ fontSize: 18 }}>{'<'}</Text>
            </TouchableOpacity>
            <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
              {new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}
            </Text>
            <TouchableOpacity onPress={() => {
              if (currentMonth === 11) {
                setCurrentMonth(0);
                setCurrentYear(currentYear + 1);
              } else {
                setCurrentMonth(currentMonth + 1);
              }
            }}>
              <Text style={{ fontSize: 18 }}>{'>'}</Text>
            </TouchableOpacity>
          </View>
          {/* Calendar Grid */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <Text key={d} style={{ width: 32, textAlign: 'center', fontWeight: 'bold' }}>{d}</Text>
            ))}
          </View>
          {monthMatrix.map((week, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {week.map((day, j) => {
                // Color mapping for event types (more visible)
                const eventColors: Record<string, {bg: string, dot: string}> = {
                  'Fertilizer': { bg: '#34d399', dot: '#059669' }, // green
                  'Irrigation': { bg: '#38bdf8', dot: '#0369a1' }, // blue
                  'Pest Control': { bg: '#f87171', dot: '#b91c1c' }, // red
                  'Weeding': { bg: '#fde047', dot: '#ca8a04' }, // yellow
                  'Harvesting': { bg: '#a78bfa', dot: '#6d28d9' }, // purple
                  'Note': { bg: '#d1d5db', dot: '#6b7280' }, // gray
                  // 'Default' key already present above, remove this duplicate
                  '': { bg: '#f3f4f6', dot: '#6b7280' },
                  'Default': { bg: '#f3f4f6', dot: '#6b7280' },
                };
                let bgColor = '#f3f4f6';
                let dots: string[] = [];
                if (day) {
                  const eventsToday = getEventsForDay(day);
                  if (eventsToday.length > 0) {
                    // Priority: Fertilizer > Irrigation > Pest Control > Weeding > Harvesting > Note > Default
                    const priority = ['Fertilizer', 'Irrigation', 'Pest Control', 'Weeding', 'Harvesting', 'Note', 'Default', ''];
                    let found = false;
                    for (const type of priority) {
                      if (eventsToday.some(e => e.task_type === type)) {
                        bgColor = eventColors[type].bg;
                        found = true;
                        break;
                      }
                    }
                    // Dots for all event types on this day
                    dots = eventsToday.map(e => eventColors[e.task_type]?.dot || eventColors['Default'].dot);
                  }
                }
                return (
                  <TouchableOpacity
                    key={j}
                    style={{
                      width: 36, height: 36, margin: 2,
                      backgroundColor: bgColor,
                      borderRadius: 8, alignItems: 'center', justifyContent: 'center',
                      borderWidth: day === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear() ? 2 : 0,
                      borderColor: '#16a34a',
                    }}
                    onPress={() => day && openDayModal(day)}
                    disabled={!day}
                  >
                    <Text style={{ color: day === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear() ? '#16a34a' : '#222', fontWeight: 'bold', fontSize: 15 }}>
                      {day ? day : ''}
                    </Text>
                    {/* Dots for each event type */}
                    {dots.length > 0 && (
                      <View style={{ flexDirection: 'row', marginTop: 2 }}>
                        {dots.slice(0, 3).map((dotColor, idx) => (
                          <View key={idx} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dotColor, marginHorizontal: 1 }} />
                        ))}
                        {dots.length > 3 && <Text style={{ fontSize: 8, color: '#222' }}>+{dots.length - 3}</Text>}
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </>
      )}
      {/* Day Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '90%' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>
              {selectedDay ? `Tasks for ${selectedDay} ${new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' })}` : ''}
            </Text>
            <FlatList
              data={getEventsForDay(selectedDay)}
              keyExtractor={(item, idx) => item.date + item.task_name + idx}
              renderItem={({ item, index }) => (
                <View style={{ marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: 'bold' }}>{item.task_name}</Text>
                    <Text>{item.task_description}</Text>
                  </View>
                  <TouchableOpacity onPress={() => handleRemoveTask(index)} style={{ marginLeft: 8 }}>
                    <Text style={{ color: 'red', fontWeight: 'bold' }}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
              ListEmptyComponent={<Text>No tasks for this day.</Text>}
            />
            {/* Add Task UI */}
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Add Task/Note</Text>
              <TextInput
                value={newTaskName}
                onChangeText={setNewTaskName}
                placeholder="Task Title"
                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 4, padding: 6 }}
              />
              <TextInput
                value={newTaskDesc}
                onChangeText={setNewTaskDesc}
                placeholder="Description (optional)"
                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 4, padding: 6 }}
              />
              <View style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 4 }}>
                <Picker
                  selectedValue={newTaskType}
                  onValueChange={setNewTaskType}
                  style={{ height: 36 }}
                >
                  <Picker.Item label="Note" value="Note" />
                  <Picker.Item label="Fertilizer" value="Fertilizer" />
                  <Picker.Item label="Irrigation" value="Irrigation" />
                  <Picker.Item label="Pest Control" value="Pest Control" />
                  <Picker.Item label="Weeding" value="Weeding" />
                  <Picker.Item label="Harvesting" value="Harvesting" />
                </Picker>
              </View>
              <Button title="Add Task" onPress={handleAddTask} disabled={!newTaskName} />
            </View>
            <TouchableOpacity onPress={closeDayModal} style={{ marginTop: 12, alignSelf: 'flex-end' }}>
              <Text style={{ color: '#3b82f6', fontWeight: 'bold' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { margin: 16, padding: 16, backgroundColor: '#fff', borderRadius: 12 },
  title: { fontWeight: 'bold', fontSize: 18, marginBottom: 8 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 14, marginBottom: 4 },
  pickerWrapper: { marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6, marginBottom: 8 },
  eventCard: { marginVertical: 8, padding: 12, backgroundColor: '#f0f2f5', borderRadius: 8 },
  eventTitle: { fontWeight: 'bold', fontSize: 16 },
  eventDate: { color: '#888', marginBottom: 4 },
  modalOverlay: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.3)' },
  modalContent: { backgroundColor:'#fff', padding:24, borderRadius:12, width:'80%' },
});
