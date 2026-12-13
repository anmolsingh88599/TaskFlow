
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type Project = {
  id: string;
  title: string;
  tasks: Task[];
};

export default function HomeScreen() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      title: 'Website Launch',
      tasks: [
        { id: 'task-1', title: 'Design homepage', completed: false },
        { id: 'task-2', title: 'Create contact page', completed: true },
        { id: 'task-3', title: 'Test website', completed: false },
      ],
    },
    {
      id: '2',
      title: 'Marketing Plan',
      tasks: [],
    },
  ]);

  const [projectName, setProjectName] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [taskName, setTaskName] = useState('');
  const [showTaskInput, setShowTaskInput] = useState(false);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  function addProject() {
    const trimmedName = projectName.trim();

    if (!trimmedName) return;

    const newProject: Project = {
      id: Date.now().toString(),
      title: trimmedName,
      tasks: [],
    };

    setProjects((previous) => [...previous, newProject]);
    setProjectName('');
    setShowInput(false);
  }

  function addTask() {
    const trimmedName = taskName.trim();

    if (!trimmedName || !selectedProjectId) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: trimmedName,
      completed: false,
    };

    setProjects((previous) =>
      previous.map((project) =>
        project.id === selectedProjectId
          ? { ...project, tasks: [...project.tasks, newTask] }
          : project
      )
    );

    setTaskName('');
    setShowTaskInput(false);
  }

  function toggleTask(taskId: string) {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === selectedProjectId
          ? {
              ...project,
              tasks: project.tasks.map((task) =>
                task.id === taskId
                  ? { ...task, completed: !task.completed }
                  : task
              ),
            }
          : project
      )
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>WELCOME BACK</Text>
          <Text style={styles.title}>TaskFlow</Text>
          <Text style={styles.subtitle}>
            Organize your projects. Get things done.
          </Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Your Overview</Text>
          <Text style={styles.summaryNumber}>
            {projects.length} Projects
          </Text>
          <Text style={styles.summaryDetail}>
            Stay focused and track your progress.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>My Projects</Text>

        <Pressable
          style={styles.addButton}
          onPress={() => setShowInput(true)}
        >
          <Text style={styles.addButtonText}>+ Create Project</Text>
        </Pressable>

        {showInput && (
          <View style={styles.inputCard}>
            <Text style={styles.projectTitle}>New Project</Text>

            <TextInput
              style={styles.projectInput}
              placeholder="Enter project name"
              value={projectName}
              onChangeText={setProjectName}
              maxLength={60}
            />

            <View style={styles.actionRow}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setShowInput(false);
                  setProjectName('');
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable style={styles.saveButton} onPress={addProject}>
                <Text style={styles.saveText}>Save Project</Text>
              </Pressable>
            </View>
          </View>
        )}

        {projects.map((project) => {
          const completed = project.tasks.filter(
            (task) => task.completed
          ).length;

          return (
            <Pressable
              key={project.id}
              style={[
                styles.card,
                selectedProjectId === project.id && styles.selectedCard,
              ]}
              onPress={() => {
                setSelectedProjectId(project.id);
                setShowTaskInput(false);
              }}
            >
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectDetail}>
                {completed} of {project.tasks.length} tasks completed
              </Text>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width:
                        project.tasks.length === 0
                          ? '0%'
                          : `${(completed / project.tasks.length) * 100}%`,
                    },
                  ]}
                />
              </View>
            </Pressable>
          );
        })}

        {selectedProject && (
          <View style={styles.card}>
            <Text style={styles.projectTitle}>
              {selectedProject.title} Checklist
            </Text>

            <Pressable
              style={styles.addButton}
              onPress={() => setShowTaskInput(true)}
            >
              <Text style={styles.addButtonText}>+ Add Task</Text>
            </Pressable>

            {showTaskInput && (
              <View>
                <TextInput
                  style={styles.projectInput}
                  placeholder="Enter task name"
                  value={taskName}
                  onChangeText={setTaskName}
                  maxLength={100}
                />

                <View style={styles.actionRow}>
                  <Pressable
                    style={styles.cancelButton}
                    onPress={() => {
                      setShowTaskInput(false);
                      setTaskName('');
                    }}
                  >
                    <Text style={styles.cancelText}>Cancel</Text>
                  </Pressable>

                  <Pressable style={styles.saveButton} onPress={addTask}>
                    <Text style={styles.saveText}>Save Task</Text>
                  </Pressable>
                </View>
              </View>
            )}

            {selectedProject.tasks.length === 0 && (
              <Text style={styles.projectDetail}>
                No tasks yet. Add your first task!
              </Text>
            )}

            {selectedProject.tasks.map((task) => (
              <Pressable
                key={task.id}
                onPress={() => toggleTask(task.id)}
                style={styles.taskRow}
              >
                <View
                  style={[
                    styles.checkbox,
                    task.completed && styles.checkboxCompleted,
                  ]}
                >
                  {task.completed && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>

                <Text
                  style={[
                    styles.taskText,
                    task.completed && styles.taskDone,
                  ]}
                >
                  {task.title}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 24,
  },
  header: {
    marginTop: 20,
    marginBottom: 28,
  },
  greeting: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#172033',
    marginTop: 8,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 8,
  },
  summary: {
    backgroundColor: '#243B80',
    padding: 22,
    borderRadius: 18,
    marginBottom: 28,
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 12,
  },
  summaryDetail: {
    color: '#D8E1FF',
    marginTop: 6,
  },
  sectionTitle: {
    color: '#172033',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#4361EE',
  },
  projectTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172033',
  },
  projectDetail: {
    color: '#64748B',
    marginTop: 8,
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    marginTop: 18,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    backgroundColor: '#4361EE',
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: '#4361EE',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 18,
  },
  projectInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
    color: '#172033',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 16,
  },
  cancelButton: {
    padding: 12,
  },
  cancelText: {
    color: '#64748B',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#4361EE',
    padding: 12,
    borderRadius: 10,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4361EE',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#4361EE',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  taskText: {
    color: '#172033',
    fontSize: 15,
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
});
