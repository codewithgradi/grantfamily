import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function FormJoin() {
  return (
    <div className="w-full max-w-md">
      <FieldSet>
        <FieldGroup>
          <Field>
            <Input id="username" type="text" placeholder="Firstname" />
          </Field>
          <Field>
            <Input id="username" type="text" placeholder="Surname" />
          </Field>
          <Field>
            <Input id="username" type="text" placeholder="Phone Number" />
          </Field>
          <Field>
            <Input id="username" type="text" placeholder="Email" />
          </Field>
          <Field>
            <Textarea placeholder="Write down anything you have in your heart..."/>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  )
}
