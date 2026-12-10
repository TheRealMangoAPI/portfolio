'use client'

import type { FormEvent } from 'react'

import { Button, Card, FieldError, Input, Label, Spinner, TextArea, TextField } from '@heroui/react'
import { Icon } from '@iconify/react'
import Image from 'next/image'

import { Section, SectionTitle } from '@/components/ui/section'
import { useContactForm } from '@/hooks/use-contact-form'

export function ContactSection() {
  const {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    updateField,
    submitForm,
    resetForm,
    isFormValid,
  } = useContactForm()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await submitForm()
  }

  if (isSubmitted) {
    return (
      <Section id="contact" className="flex-col pt-16 sm:pt-24 lg:pt-36">
        <Card className="p-4 sm:p-6 lg:p-8 w-full max-w-6xl">
          <Card.Content className="flex flex-col items-center justify-center text-center gap-4 sm:gap-6 py-8 sm:py-12">
            <div className="w-24 h-24 sm:w-32 sm:h-32">
              <Image
                src="/thumbs-up-3d.png"
                width={500}
                height={500}
                sizes="128px"
                alt="Success"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold">Message has been delivered!</h3>
              <p className="text-muted max-w-md text-sm sm:text-base">
                Thank you for reaching out! I've received your message and will get back to you as soon as possible.
              </p>
            </div>
            <Button variant="ghost" onPress={resetForm}>
              <Icon icon="material-symbols:arrow-back" width={20} height={20} />
              Send Another Message
            </Button>
          </Card.Content>
        </Card>
      </Section>
    )
  }

  return (
    <Section id="contact" className="flex-col pt-16 sm:pt-24 lg:pt-36">
      <Card className="p-4 sm:p-6 lg:p-8 w-full max-w-6xl">
        <Card.Header className="items-center pb-2 sm:pb-4">
          <SectionTitle
            title="Contact Me"
            subTitle="CONTACT"
            description="Feel free to reach out for collaborations or just a friendly hello!"
          />
        </Card.Header>
        <form onSubmit={handleSubmit}>
          <Card.Content className="flex flex-col w-full gap-4 sm:gap-6">
            <TextField
              fullWidth
              isRequired
              validationBehavior="aria"
              value={formData.name}
              onChange={value => updateField('name', value)}
              isInvalid={!!errors.name}
            >
              <Label>Name</Label>
              <Input />
              <FieldError className="text-sm font-medium">{errors.name}</FieldError>
            </TextField>
            <TextField
              fullWidth
              isRequired
              type="email"
              validationBehavior="aria"
              value={formData.email}
              onChange={value => updateField('email', value)}
              isInvalid={!!errors.email}
            >
              <Label>Email</Label>
              <Input />
              <FieldError className="text-sm font-medium">{errors.email}</FieldError>
            </TextField>
            <TextField
              fullWidth
              isRequired
              validationBehavior="aria"
              value={formData.message}
              onChange={value => updateField('message', value)}
              isInvalid={!!errors.message}
            >
              <Label>Message</Label>
              <TextArea rows={4} className="min-h-24 max-h-64" />
              <FieldError className="text-sm font-medium">{errors.message}</FieldError>
            </TextField>
            {errors.general && (
              <div className="text-danger text-sm font-medium bg-danger-soft border border-danger/30 rounded-lg p-3 flex items-center gap-2">
                <Icon icon="material-symbols:error" width={16} height={16} />
                {errors.general}
              </div>
            )}
          </Card.Content>
          <Card.Footer className="flex flex-col sm:flex-row items-center gap-4 pt-4 sm:pt-6">
            <p className="text-sm text-muted text-center sm:text-left">
              Don't be shy, whether it's a quick question, a big idea, or just saying hi 👋
            </p>
            <Button
              type="submit"
              variant="primary"
              className="sm:ml-auto font-semibold w-full sm:w-auto"
              isPending={isSubmitting}
              isDisabled={isSubmitting || !isFormValid}
            >
              {({ isPending }) => (
                <>
                  Send Message
                  {isPending
                    ? <Spinner size="sm" color="current" />
                    : <Icon icon="lets-icons:send-duotone" width={24} height={24} />}
                </>
              )}
            </Button>
          </Card.Footer>
        </form>
      </Card>
    </Section>
  )
}
