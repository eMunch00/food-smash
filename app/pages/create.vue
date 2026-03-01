<script setup lang="ts">
/**
 * Create Page for the FoodSmash application.
 * This page provides a form for users to add their own food combinations.
 * It includes a dynamic tag input field where tags are added with a comma.
 */
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

// Form fields refs
const foodOne = ref('')
const foodTwo = ref('')
const description = ref('')

// Tag management refs
const currentTag = ref('')
const tags = ref<string[]>([])

/**
 * Handles input on the tags field.
 * If the user types a comma, the current input is converted into a tag.
 */
const handleTagInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  const value = input.value

  // Check if the last character typed was a comma
  if (value.endsWith(',')) {
    // Remove the comma and trim any whitespace
    const newTag = value.slice(0, -1).trim()
    
    // Validate the new tag before adding
    if (newTag) {
      // Rule: No more than 5 tags allowed
      if (tags.value.length >= 5) {
        alert('Maximum of 5 tags allowed.')
        currentTag.value = ''
        return
      }
      
      // Rule: Do not allow duplicate tags
      if (!tags.value.includes(newTag)) {
        tags.value.push(newTag)
      }
    }
    
    // Clear the input field for the next tag
    currentTag.value = ''
  }
}

/**
 * Removes a tag from the list when the user clicks the delete icon.
 * @param index - The index of the tag to remove
 */
const removeTag = (index: number) => {
  tags.value.splice(index, 1)
}

/**
 * Handles the form submission for the new food combination.
 * Validates required fields and logs the final combo data.
 */
const handleSubmit = () => {
  // Basic validation to ensure required fields are filled
  if (!foodOne.value || !foodTwo.value || !description.value) {
    alert('Please fill out all required fields.')
    return
  }
  
  // Construct the final data object including the list of tags
  const comboData = {
    foodOne: foodOne.value,
    foodTwo: foodTwo.value,
    description: description.value,
    tags: [...tags.value],
  };

  // For now, we just log the data to the console
  // In a real app, this would be sent to an API
  console.log('New Combo Data:', comboData)

  // Clear the entire form after successful "submission"
  foodOne.value = ''
  foodTwo.value = ''
  description.value = ''
  tags.value = []
  currentTag.value = ''
};
</script>

<template>
  <div class="create-page">
    <h1 class="page-title">Create a New Combo</h1>
    <form @submit.prevent="handleSubmit" class="create-form">
      <!-- Field for the first food item -->
      <div class="form-group">
        <label for="foodOne">Food One</label>
        <input
          type="text"
          id="foodOne"
          v-model="foodOne"
          required
        />
      </div>

      <!-- Field for the second food item -->
      <div class="form-group">
        <label for="foodTwo">Food Two</label>
        <input
          type="text"
          id="foodTwo"
          v-model="foodTwo"
          required
        />
      </div>

      <!-- Field for a brief description of the combo -->
      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="description"
          rows="4"
          required
        ></textarea>
      </div>

      <!-- Dynamic tag input field -->
      <div class="form-group">
        <label for="tags">Tags (type a comma to add)</label>
        <input
          type="text"
          id="tags"
          v-model="currentTag"
          @input="handleTagInput"
          placeholder="e.g. sweet, savory, crunchy,"
        />
        
        <!-- List of added tags shown as pills below the input -->
        <div v-if="tags.length > 0" class="tags-container">
          <span v-for="(tag, index) in tags" :key="index" class="tag-pill">
            {{ tag }}
            <button 
              type="button" 
              class="tag-remove" 
              @click="removeTag(index)"
              aria-label="Remove tag"
            >
              <X :size="14" />
            </button>
          </span>
        </div>
      </div>

      <button type="submit" class="btn submit-btn">Create Combo</button>
    </form>
  </div>
</template>
