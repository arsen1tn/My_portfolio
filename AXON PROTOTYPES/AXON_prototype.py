print("Starting AI training...")

states = 5
actions = 2
success = 0
episode = 0

import numpy as np
import os

try:
        Q = np.load("Brain_ANP.npy")
except:
        print("Sorry, I forgot, I need to start learning again.")
        Q = np.zeros((states, actions))

alpha = 0.1
gamma = 0.9
epsilon = 0.3

rewards = [0, 0, 0, 0, 1]

import random

def choose_action(state):
    if random.random() < epsilon:
        return random.randint(0, 1)
    return np.argmax(Q[state])

def get_next_state(state, action):
    if action == 0:
        return max(0, state - 1)
    else:
        return min(states - 1, state + 1)
    
for episode in range(1000):
    
        state = 0
        steps = 0
        
        import time
        time.sleep(0.1)
         
        while state != 4 and steps < 20:
            action = choose_action(state)
            new_state = get_next_state(state, action)
            reward = rewards[new_state]
            
            Q[state][action] = Q[state][action] + alpha * (reward + gamma * np.max(Q[new_state]) - Q[state][action])
            
            state = new_state
            steps += 1
        
            if state == 4:
             success += 1
            
       
        print(f"Episode: {episode+1}, Success Rate: {success/(episode+1)}")
        
np.save("Brain_ANP.npy", Q)

print("Training completed.")
