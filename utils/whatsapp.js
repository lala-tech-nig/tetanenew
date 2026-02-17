export const CONTACT_NUMBER = '+2347066661678';

export const generateEnrollmentLink = (course) => {
    const message = `Hey there, am interested in this course:
  
Title: ${course.title}
Code: ${course.courseCode}
Cost: ₦${course.cost.toLocaleString()}
Link: ${window.location.origin}/courses/${course.id} (Ref Image)

Please connect me with the instructor.`;

    return `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const generateInstructorLink = () => {
    const message = "Hey there, am interested in becoming an instructor at Tetane.";
    return `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const generateContactLink = () => {
    const message = "Hello, I have an inquiry about Tetane.";
    return `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const generateRequestConceptLink = () => {
    const message = "Hey there, I didn't find the photography or videography course I'm interested in. I'd like to request a specific course or topic.";
    return `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;
};
