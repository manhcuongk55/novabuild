import time
import random

class StealthArchetype:
    """Defines a human-like behavioral personality for a browser sessions."""
    def __init__(self, name, typing_speed_range, scroll_intensity, thinking_range):
        self.name = name
        self.typing_speed = typing_speed_range # (min, max)
        self.scroll_intensity = scroll_intensity # 1 to 10
        self.thinking_range = thinking_range # (min, max)

class StealthClusterManager:
    def __init__(self):
        self.archetypes = {
            "the_fast_typer": StealthArchetype("Fast Typer", (0.02, 0.08), 3, (0.5, 1.5)),
            "the_slow_reader": StealthArchetype("Slow Reader", (0.1, 0.3), 8, (2.0, 5.0)),
            "the_casual_scroller": StealthArchetype("Casual Scroller", (0.05, 0.15), 5, (1.0, 3.0))
        }
        self.active_profiles = {}

    def spawn_profile(self, profile_id):
        archetype_key = random.choice(list(self.archetypes.keys()))
        archetype = self.archetypes[archetype_key]
        self.active_profiles[profile_id] = archetype
        print(f"[CLUSTER] Profile '{profile_id}' spawned as '{archetype.name}'")
        return archetype

    def simulate_action(self, profile_id, action_type, payload=None):
        if profile_id not in self.active_profiles:
            self.spawn_profile(profile_id)
        
        archetype = self.active_profiles[profile_id]
        print(f"[CLUSTER][{profile_id}] Performing '{action_type}' using '{archetype.name}' personality...")

        if action_type == "type":
            for char in payload:
                delay = random.uniform(archetype.typing_speed[0], archetype.typing_speed[1])
                time.sleep(delay)
            print(f"[CLUSTER][{profile_id}] Typing complete.")

        elif action_type == "read":
            thinking = random.uniform(archetype.thinking_range[0], archetype.thinking_range[1])
            time.sleep(thinking)
            print(f"[CLUSTER][{profile_id}] Finished reading (Thinking time: {thinking:.2f}s)")

        elif action_type == "navigate":
            # Real humans often pause after navigation
            time.sleep(random.uniform(1.8, 4.2))
            print(f"[CLUSTER][{profile_id}] Navigation complete.")

if __name__ == "__main__":
    # Simulate a cluster of 3 agents
    cluster = StealthClusterManager()
    
    agents = ["investor_agent_01", "broker_agent_42", "scout_bot_99"]
    
    for agent_id in agents:
        cluster.simulate_action(agent_id, "navigate")
        cluster.simulate_action(agent_id, "read")
        cluster.simulate_action(agent_id, "type", "Check availability for the District 9 lot.")
        print("-" * 30)
