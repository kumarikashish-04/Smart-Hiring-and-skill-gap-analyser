exports.matchSkills = (candidateSkills, jobSkills) => {

    console.log("🧠 Skill Matching Service Running");

    const matched = candidateSkills.filter(skill =>
        jobSkills.includes(skill)
    );

    return (matched.length / jobSkills.length) * 100;
};
