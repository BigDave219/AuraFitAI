import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Dimensions
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function App() {
  const [step, setStep] = useState('landing');
  const [formData, setFormData] = useState({
    fitnessLevel: 'Beginner',
    exerciseMode: 'Weight Training',
    heightUnit: 'ft-in',
    heightCm: '',
    heightFt: '',
    heightIn: '',
    weightUnit: 'st-lbs',
    weightKg: '',
    weightLbs: '',
    weightSt: '',
    weightStLbs: ''
  });

  const generateWorkoutPlan = (data) => {
    const plans = {
      'Weight Training': {
        strategy: "Apply Progressive Overload: Increase your working weight by 2.5-5 lbs each week. If you cannot increase weight, focus on adding 1-2 reps per set with perfect form before jumping to the next dumbbell/plate tier.",
        schedule: [
          { day: "Day 1", workout: "Full Body Push (Squats, Bench, Overhead Press)", tips: "Focus on eccentric control (3 seconds down)." },
          { day: "Day 2", workout: "Active Recovery or Mobility", tips: "15 mins of stretching." },
          { day: "Day 3", workout: "Full Body Pull (Deadlifts, Rows, Pull-downs)", tips: "Keep your core braced during heavy pulls." },
          { day: "Day 4", workout: "Rest", tips: "Prioritize protein intake." }
        ],
        metrics: [
          "1-Rep Max (1RM) on your primary compound lift (e.g., Squat or Bench).",
          "Total volume lifted in a single session compared to Week 1.",
          "Strict form check: Can you do 10 bodyweight pull-ups/push-ups unbroken?"
        ]
      },
      'Walking': {
        strategy: "The 10% Incremental Rule: Increase your total weekly walking distance or duration by a maximum of 10% each week to build aerobic base safely and avoid shin splints.",
        schedule: [
          { day: "Day 1", workout: "30 Min Brisk Pace", tips: "Maintain a pace where you can hold a conversation." },
          { day: "Day 2", workout: "Rest", tips: "Light stretching for calves." },
          { day: "Day 3", workout: "45 Min Endurance Walk", tips: "Focus on posture; keep shoulders back." },
          { day: "Day 4", workout: "20 Min Interval Walk", tips: "Alternate 1 min fast, 2 mins slow." }
        ],
        metrics: [
          "5K Completion Time: Measure how fast you can walk 3.1 miles.",
          "Average Resting Heart Rate: Check if it has dropped since Week 1.",
          "Max continuous walking distance without needing a break."
        ]
      },
      'Swimming': {
        strategy: "Interval Reduction Method: Every two weeks, decrease your rest intervals at the wall by 5 seconds, or increase your active swimming blocks by 2 lengths before pausing.",
        schedule: [
          { day: "Day 1", workout: "10x 50m Freestyle (30s rest)", tips: "Focus on bilateral breathing." },
          { day: "Day 2", workout: "Rest / Dryland Mobility", tips: "Shoulder rotations." },
          { day: "Day 3", workout: "500m Continuous Swim", tips: "Find a rhythm; don't sprint." },
          { day: "Day 4", workout: "Drill Work (Kickboards, Pull buoys)", tips: "Isolate leg and arm mechanics." }
        ],
        metrics: [
          "100m Sprint Time: Maximum effort for 4 lengths.",
          "Maximum continuous swimming distance without touching the floor/wall.",
          "Breathing efficiency: Average strokes per breath on a 50m length."
        ]
      }
    };
    return plans[data.exerciseMode] || plans['Weight Training'];
  };

  const handleInputChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const submitForm = () => {
    setStep('loading');
    setTimeout(() => {
      setStep('results');
    }, 2500);
  };

  const renderFormattedMetrics = () => {
    let h = formData.heightUnit === 'cm' ? `${formData.heightCm} cm` : `${formData.heightFt}ft ${formData.heightIn}in`;
    let w = '';
    if (formData.weightUnit === 'kg') w = `${formData.weightKg} kg`;
    else if (formData.weightUnit === 'lbs') w = `${formData.weightLbs} lbs`;
    else w = `${formData.weightSt}st ${formData.weightStLbs}lbs`;
    return `${h} • ${formData.fitnessLevel} • ${formData.exerciseMode}`;
  };

  // --- LANDING SCREEN ---
  if (step === 'landing') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Feather name="activity" size={24} color="#2563eb" />
            <Text style={styles.headerTitle}>AuraFit.AI</Text>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.landingContent}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>AI-Powered Fitness</Text>
          </View>
          <Text style={styles.title}>Stop guessing.{"\n"}Start <Text style={{ color: '#2563eb' }}>progressing.</Text></Text>
          <Text style={styles.subtitle}>
            Generate a personalized 12-week workout plan tailored to your exact body metrics, fitness level, and preferred training style in seconds.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setStep('form')}>
            <Text style={styles.buttonText}>Create My Plan</Text>
            <Feather name="chevron-right" size={20} color="white" />
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // --- FORM SCREEN ---
  if (step === 'form') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AuraFit.AI</Text>
          <TouchableOpacity onPress={() => setStep('landing')}>
            <Text style={styles.restartButton}>Restart</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.formContent}>
          <Text style={styles.formTitle}>Customize Your Protocol</Text>

          {/* Exercise Mode */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Preferred Exercise Mode</Text>
            <View style={styles.exerciseGrid}>
              {['Weight Training', 'Walking', 'Swimming'].map(mode => (
                <TouchableOpacity
                  key={mode}
                  style={[styles.exerciseButton, formData.exerciseMode === mode && styles.exerciseButtonActive]}
                  onPress={() => handleInputChange('exerciseMode', mode)}
                >
                  <Feather name={mode === 'Weight Training' ? 'zap' : mode === 'Walking' ? 'navigation-2' : 'droplet'} size={24} color={formData.exerciseMode === mode ? '#2563eb' : '#999'} />
                  <Text style={[styles.exerciseButtonText, formData.exerciseMode === mode && styles.exerciseButtonTextActive]}>{mode}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Fitness Level */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Current Fitness Level</Text>
            {['Beginner', 'Intermediate', 'Advanced'].map(level => (
              <TouchableOpacity
                key={level}
                style={[styles.selectOption, formData.fitnessLevel === level && styles.selectOptionActive]}
                onPress={() => handleInputChange('fitnessLevel', level)}
              >
                <Text style={[styles.selectOptionText, formData.fitnessLevel === level && styles.selectOptionTextActive]}>{level}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Height */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Height</Text>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[styles.unitButton, formData.heightUnit === 'cm' && styles.unitButtonActive]}
                onPress={() => handleInputChange('heightUnit', 'cm')}
              >
                <Text style={[styles.unitButtonText, formData.heightUnit === 'cm' && styles.unitButtonTextActive]}>cm</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, formData.heightUnit === 'ft-in' && styles.unitButtonActive]}
                onPress={() => handleInputChange('heightUnit', 'ft-in')}
              >
                <Text style={[styles.unitButtonText, formData.heightUnit === 'ft-in' && styles.unitButtonTextActive]}>ft & in</Text>
              </TouchableOpacity>
            </View>
            {formData.heightUnit === 'cm' ? (
              <TextInput
                style={styles.input}
                placeholder="e.g. 180"
                value={formData.heightCm}
                onChangeText={(value) => handleInputChange('heightCm', value)}
                keyboardType="numeric"
              />
            ) : (
              <View style={styles.inputRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Feet"
                  value={formData.heightFt}
                  onChangeText={(value) => handleInputChange('heightFt', value)}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[styles.input, { flex: 1, marginLeft: 12 }]}
                  placeholder="Inches"
                  value={formData.heightIn}
                  onChangeText={(value) => handleInputChange('heightIn', value)}
                  keyboardType="numeric"
                />
              </View>
            )}
          </View>

          {/* Weight */}
          <View style={styles.formSection}>
            <Text style={styles.label}>Weight</Text>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[styles.unitButton, formData.weightUnit === 'kg' && styles.unitButtonActive]}
                onPress={() => handleInputChange('weightUnit', 'kg')}
              >
                <Text style={[styles.unitButtonText, formData.weightUnit === 'kg' && styles.unitButtonTextActive]}>kg</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, formData.weightUnit === 'lbs' && styles.unitButtonActive]}
                onPress={() => handleInputChange('weightUnit', 'lbs')}
              >
                <Text style={[styles.unitButtonText, formData.weightUnit === 'lbs' && styles.unitButtonTextActive]}>lbs</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, formData.weightUnit === 'st-lbs' && styles.unitButtonActive]}
                onPress={() => handleInputChange('weightUnit', 'st-lbs')}
              >
                <Text style={[styles.unitButtonText, formData.weightUnit === 'st-lbs' && styles.unitButtonTextActive]}>st & lbs</Text>
              </TouchableOpacity>
            </View>
            {formData.weightUnit === 'kg' && (
              <TextInput
                style={styles.input}
                placeholder="e.g. 75"
                value={formData.weightKg}
                onChangeText={(value) => handleInputChange('weightKg', value)}
                keyboardType="numeric"
              />
            )}
            {formData.weightUnit === 'lbs' && (
              <TextInput
                style={styles.input}
                placeholder="e.g. 165"
                value={formData.weightLbs}
                onChangeText={(value) => handleInputChange('weightLbs', value)}
                keyboardType="numeric"
              />
            )}
            {formData.weightUnit === 'st-lbs' && (
              <View style={styles.inputRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Stone"
                  value={formData.weightSt}
                  onChangeText={(value) => handleInputChange('weightSt', value)}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[styles.input, { flex: 1, marginLeft: 12 }]}
                  placeholder="Lbs"
                  value={formData.weightStLbs}
                  onChangeText={(value) => handleInputChange('weightStLbs', value)}
                  keyboardType="numeric"
                />
              </View>
            )}
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={submitForm}>
            <Text style={styles.buttonText}>Generate 12-Week Plan</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // --- LOADING SCREEN ---
  if (step === 'loading') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.centerContent, { justifyContent: 'center' }]}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingTitle}>Architecting your protocol...</Text>
          <Text style={styles.loadingSubtitle}>Cross-referencing biomechanics and applying progressive overload models.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // --- RESULTS SCREEN ---
  if (step === 'results') {
    const plan = generateWorkoutPlan(formData);
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AuraFit.AI</Text>
          <TouchableOpacity onPress={() => setStep('landing')}>
            <Text style={styles.restartButton}>Restart</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.resultsContent}>
          <View style={styles.targetBar}>
            <Text style={styles.targetText}>{renderFormattedMetrics()}</Text>
          </View>

          {/* Strategy Section */}
          <View style={styles.resultSection}>
            <Text style={styles.sectionLabel}>Section A • Core Strategy</Text>
            <View style={styles.strategyCard}>
              <Text style={styles.strategyTitle}>12-Week Progression Logic</Text>
              <Text style={styles.strategyText}>{plan.strategy}</Text>
            </View>
          </View>

          {/* Schedule Section */}
          <View style={styles.resultSection}>
            <Text style={styles.sectionLabel}>Section B • Baseline Schedule</Text>
            {plan.schedule.map((item, idx) => (
              <View key={idx} style={styles.scheduleCard}>
                <Text style={styles.dayLabel}>{item.day}</Text>
                <Text style={styles.workoutTitle}>{item.workout}</Text>
                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>💡 <Text style={{ fontWeight: 'bold' }}>AI Tip:</Text> {item.tips}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Progress Checker */}
          <View style={styles.resultSection}>
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <Feather name="award" size={24} color="#eab308" />
                <Text style={styles.progressTitle}>Week 12 Progress Checker</Text>
              </View>
              <Text style={styles.progressSubtitle}>In exactly 3 months, record your results against these 3 specific metrics to measure your tangible progress.</Text>
              {plan.metrics.map((metric, idx) => (
                <View key={idx} style={styles.metricItem}>
                  <View style={styles.metricNumber}>
                    <Text style={styles.metricNumberText}>{idx + 1}</Text>
                  </View>
                  <Text style={styles.metricText}>{metric}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    backgroundColor: '#fff',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  restartButton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#a3a3a3',
  },
  landingContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  badge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e40af',
  },
  title: {
    fontSize: 44,
    fontWeight: '900',
    lineHeight: 48,
    marginBottom: 24,
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#737373',
    marginBottom: 32,
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#18181b',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  formContent: {
    padding: 24,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  formSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
  },
  exerciseGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  exerciseButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  exerciseButtonActive: {
    borderColor: '#2563eb',
    backgroundColor: '#dbeafe',
  },
  exerciseButtonText: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
    color: '#666',
    textAlign: 'center',
  },
  exerciseButtonTextActive: {
    color: '#2563eb',
  },
  selectOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 8,
    backgroundColor: '#fafafa',
  },
  selectOptionActive: {
    borderColor: '#2563eb',
    backgroundColor: '#dbeafe',
  },
  selectOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectOptionTextActive: {
    color: '#2563eb',
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: '#d4d4d8',
    borderRadius: 8,
    padding: 4,
    marginBottom: 12,
  },
  unitButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: '#fff',
  },
  unitButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
  },
  unitButtonTextActive: {
    color: '#000',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 24,
    textAlign: 'center',
  },
  loadingSubtitle: {
    fontSize: 14,
    color: '#737373',
    marginTop: 8,
    textAlign: 'center',
  },
  resultsContent: {
    padding: 24,
  },
  targetBar: {
    backgroundColor: '#18181b',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  targetText: {
    color: '#a3a3a3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
  },
  resultSection: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#a3a3a3',
    marginBottom: 12,
  },
  strategyCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },
  strategyTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  strategyText: {
    fontSize: 13,
    color: '#52525b',
    lineHeight: 20,
  },
  scheduleCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 12,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563eb',
    marginBottom: 4,
  },
  workoutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  tipBox: {
    backgroundColor: '#fafafa',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  tipText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  progressCard: {
    backgroundColor: '#18181b',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  progressSubtitle: {
    fontSize: 13,
    color: '#a3a3a3',
    lineHeight: 20,
    marginBottom: 20,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#27272a',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3f3f46',
    gap: 12,
  },
  metricNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#52525b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  metricText: {
    fontSize: 12,
    color: '#e4e4e7',
    lineHeight: 18,
    flex: 1,
  },
});