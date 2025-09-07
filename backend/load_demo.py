#!/usr/bin/env python3
"""
Script to load demo tasks into FocusBoard
Run this to populate the board with example tasks
"""

import json
import shutil
import os

def load_demo_tasks():
    """Load demo tasks from demo_tasks.json to tasks.json"""
    demo_file = "demo_tasks.json"
    tasks_file = "tasks.json"
    
    if not os.path.exists(demo_file):
        print(f"❌ Demo file {demo_file} not found")
        return
    
    if os.path.exists(tasks_file):
        response = input(f"⚠️  {tasks_file} already exists. Overwrite? (y/N): ")
        if response.lower() != 'y':
            print("❌ Demo loading cancelled")
            return
    
    try:
        shutil.copy(demo_file, tasks_file)
        print(f"✅ Demo tasks loaded successfully!")
        print(f"📋 {tasks_file} now contains example tasks")
        print("🚀 Start the application to see the demo data")
    except Exception as e:
        print(f"❌ Error loading demo tasks: {e}")

if __name__ == "__main__":
    load_demo_tasks()
