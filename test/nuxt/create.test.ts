import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'

// component imports
import Create from '../../app/pages/create.vue'

describe('CreatePage', () => {
  it('should submit the form with the correct values', async () => {
    const wrapper = await mountSuspended(Create)
    const consoleSpy = vi.spyOn(console, 'log')

    // Fill out the required fields
    await wrapper.find('#foodOne').setValue('Marmite')
    await wrapper.find('#foodTwo').setValue('Cheese')
    await wrapper.find('#description').setValue('A classic savory delight.')
    
    // Add tags by simulating typing with commas
    const tagInput = wrapper.find('#tags')
    
    // Type 'savory,'
    await tagInput.setValue('savory,')
    await tagInput.trigger('input')
    
    // Type 'classic,'
    await tagInput.setValue('classic,')
    await tagInput.trigger('input')

    // Submit the form
    await wrapper.find('form').trigger('submit.prevent')

    // Expect the console log to contain the correctly formatted data
    expect(consoleSpy).toHaveBeenCalledWith('New Combo Data:', {
      foodOne: 'Marmite',
      foodTwo: 'Cheese',
      description: 'A classic savory delight.',
      tags: ['savory', 'classic'],
    })
  })

  it('should add a tag pill when a comma is typed', async () => {
    const wrapper = await mountSuspended(Create)
    const tagInput = wrapper.find('#tags')

    // Type a tag and a comma
    await tagInput.setValue('crunchy,')
    await tagInput.trigger('input')

    // Check if the tag pill is rendered
    const tagPills = wrapper.findAll('.tag-pill')
    expect(tagPills.length).toBe(1)
    expect(tagPills[0].text()).toContain('crunchy')
    
    // Check if the input is cleared
    expect((tagInput.element as HTMLInputElement).value).toBe('')
  })

  it('should not allow more than 5 tags', async () => {
    const wrapper = await mountSuspended(Create)
    const tagInput = wrapper.find('#tags')
    
    // Mock window.alert
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

    // Add 5 tags
    for (let i = 1; i <= 5; i++) {
      await tagInput.setValue(`tag${i},`)
      await tagInput.trigger('input')
    }

    // Try to add a 6th tag
    await tagInput.setValue('tag6,')
    await tagInput.trigger('input')

    expect(wrapper.findAll('.tag-pill').length).toBe(5)
    expect(alertSpy).toHaveBeenCalledWith('Maximum of 5 tags allowed.')
  })

  it('should remove a tag when the remove button is clicked', async () => {
    const wrapper = await mountSuspended(Create)
    const tagInput = wrapper.find('#tags')

    // Add a tag
    await tagInput.setValue('spicy,')
    await tagInput.trigger('input')

    // Find and click the remove button
    const removeBtn = wrapper.find('.tag-remove')
    await removeBtn.trigger('click')

    // Check if the tag pill is gone
    expect(wrapper.findAll('.tag-pill').length).toBe(0)
  })
})
